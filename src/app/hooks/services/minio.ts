import * as Minio from "minio"

const minioClient = new Minio.Client({
  endPoint: process.env.MINIO_ENDPOINT || "localhost",
  port: parseInt(process.env.MINIO_API_PORT || "9000"),
  useSSL: process.env.MINIO_USE_SSL === "true",
  accessKey: process.env.MINIO_ROOT_USER,
  secretKey: process.env.MINIO_ROOT_PASSWORD,
})

export const MINIO_BUCKET = process.env.MINIO_BUCKET || ""

export async function initializeBucket() {
  try {
    const exists = await minioClient.bucketExists(MINIO_BUCKET)
    if (!exists) {
      await minioClient.makeBucket(MINIO_BUCKET, "us-east-1")
    }
  } catch (error) {
    console.error("Error initializing MinIO bucket:", error)
    throw error
  }
}

export async function uploadFile(
  fileName: string,
  fileBuffer: Buffer,
  contentType: string,
  filePath = ""
): Promise<string> {
  const objectName = filePath ? `${filePath}/${fileName}` : fileName

  try {
    await minioClient.putObject(MINIO_BUCKET, objectName, fileBuffer, fileBuffer.length, {
      "Content-Type": contentType,
    })
    return objectName
  } catch (error) {
    console.error("Error uploading file to MinIO:", error)
    throw error
  }
}

export async function deleteFile(objectName: string): Promise<void> {
  try {
    await minioClient.removeObject(MINIO_BUCKET, objectName)
  } catch (error) {
    console.error("Error deleting file from MinIO:", error)
    throw error
  }
}

export function getFileUrl(objectName: string, expirySeconds = 86400): Promise<string> {
  return minioClient.presignedGetObject(MINIO_BUCKET, objectName, expirySeconds)
}

export async function getFileStream(objectName: string) {
  return minioClient.getObject(MINIO_BUCKET, objectName)
}

export default minioClient
