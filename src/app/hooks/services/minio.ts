import { MINIO_CONFIG, STORAGE_BUCKETS } from "@/lib/constants"
import * as Minio from "minio"

// MinIO Client
const minioClient = new Minio.Client({
  endPoint: MINIO_CONFIG.ENDPOINT,
  port: MINIO_CONFIG.PORT,
  useSSL: MINIO_CONFIG.USE_SSL,
  accessKey: MINIO_CONFIG.ACCESS_KEY,
  secretKey: MINIO_CONFIG.SECRET_KEY,
})

// Public bucket policy for read-only access
const PUBLIC_BUCKET_POLICY = {
  Version: "2012-10-17",
  Statement: [
    {
      Effect: "Allow",
      Principal: { AWS: ["*"] },
      Action: ["s3:GetObject"],
      Resource: [`arn:aws:s3:::${STORAGE_BUCKETS.PUBLIC_ASSETS}/*`],
    },
  ],
}

// Initialize public bucket with public read policy
export async function initializePublicBucket(): Promise<void> {
  try {
    const exists = await minioClient.bucketExists(STORAGE_BUCKETS.PUBLIC_ASSETS)
    if (!exists) {
      await minioClient.makeBucket(STORAGE_BUCKETS.PUBLIC_ASSETS, "us-east-1")
      await minioClient.setBucketPolicy(
        STORAGE_BUCKETS.PUBLIC_ASSETS,
        JSON.stringify(PUBLIC_BUCKET_POLICY)
      )
      console.log(`Bucket ${STORAGE_BUCKETS.PUBLIC_ASSETS} created with public policy`)
    }
  } catch (error) {
    console.error("Error initializing public bucket:", error)
    throw error
  }
}

// Initialize private bucket (no public access)
export async function initializePrivateBucket(): Promise<void> {
  try {
    const exists = await minioClient.bucketExists(STORAGE_BUCKETS.PRIVATE_FILES)
    if (!exists) {
      await minioClient.makeBucket(STORAGE_BUCKETS.PRIVATE_FILES, "us-east-1")
      console.log(`Bucket ${STORAGE_BUCKETS.PRIVATE_FILES} created (private)`)
    }
  } catch (error) {
    console.error("Error initializing private bucket:", error)
    throw error
  }
}

// Upload file to public bucket (for thumbnails, avatars)
export async function uploadToPublicBucket(
  fileName: string,
  fileBuffer: Buffer,
  contentType: string,
  filePath = ""
): Promise<string> {
  const objectName = filePath ? `${filePath}/${fileName}` : fileName

  try {
    await initializePublicBucket()
    await minioClient.putObject(
      STORAGE_BUCKETS.PUBLIC_ASSETS,
      objectName,
      fileBuffer,
      fileBuffer.length,
      { "Content-Type": contentType }
    )
    return objectName
  } catch (error) {
    console.error("Error uploading to public bucket:", error)
    throw error
  }
}

// Upload file (wrapper for assignment uploads - uses private bucket)
export async function uploadFile(
  fileName: string,
  fileBuffer: Buffer,
  contentType: string,
  filePath = "assignments"
): Promise<string> {
  return uploadToPrivateBucket(fileName, fileBuffer, contentType, filePath)
}

// Upload file to private bucket (for assignments, videos)
export async function uploadToPrivateBucket(
  fileName: string,
  fileBuffer: Buffer,
  contentType: string,
  filePath = ""
): Promise<string> {
  const objectName = filePath ? `${filePath}/${fileName}` : fileName

  try {
    await initializePrivateBucket()
    await minioClient.putObject(
      STORAGE_BUCKETS.PRIVATE_FILES,
      objectName,
      fileBuffer,
      fileBuffer.length,
      { "Content-Type": contentType }
    )
    return objectName
  } catch (error) {
    console.error("Error uploading to private bucket:", error)
    throw error
  }
}

// Get public URL (no expiry, direct access)
export function getPublicUrl(objectName: string): string {
  const protocol = MINIO_CONFIG.USE_SSL ? "https" : "http"
  const port = MINIO_CONFIG.PORT !== 80 && MINIO_CONFIG.PORT !== 443 ? `:${MINIO_CONFIG.PORT}` : ""
  return `${protocol}://${MINIO_CONFIG.ENDPOINT}${port}/${STORAGE_BUCKETS.PUBLIC_ASSETS}/${objectName}`
}

//Get presigned URL for private files (with expiry)
export async function getPresignedUrl(objectName: string, expirySeconds = 3600): Promise<string> {
  return minioClient.presignedGetObject(STORAGE_BUCKETS.PRIVATE_FILES, objectName, expirySeconds)
}

// Delete file from public bucket
export async function deleteFromPublicBucket(objectName: string): Promise<void> {
  try {
    await minioClient.removeObject(STORAGE_BUCKETS.PUBLIC_ASSETS, objectName)
  } catch (error) {
    console.error("Error deleting from public bucket:", error)
    throw error
  }
}

// Delete file from private bucket
export async function deleteFromPrivateBucket(objectName: string): Promise<void> {
  try {
    await minioClient.removeObject(STORAGE_BUCKETS.PRIVATE_FILES, objectName)
  } catch (error) {
    console.error("Error deleting from private bucket:", error)
    throw error
  }
}

export default minioClient
