"use server"

import { STORAGE_PATHS, UPLOAD_CONFIG, UPLOAD_MESSAGES } from "@/lib/constants"
import { getPublicUrl, uploadToPublicBucket } from "@/lib/hooks/services/minio"
import { NextRequest, NextResponse } from "next/server"
import { v4 as uuidv4 } from "uuid"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File | null
    const path = (formData.get("path") as string) || STORAGE_PATHS.LESSON_VIDEOS

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    // Validate file type
    const allowedTypes: string[] = [...UPLOAD_CONFIG.ALLOWED_VIDEO_TYPES]
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ error: UPLOAD_MESSAGES.INVALID_FILE_TYPE }, { status: 400 })
    }

    // Validate file size
    if (file.size > UPLOAD_CONFIG.MAX_VIDEO_SIZE) {
      return NextResponse.json({ error: UPLOAD_MESSAGES.FILE_TOO_LARGE }, { status: 400 })
    }

    // Generate unique filename
    const extension = file.name.split(".").pop() || "mp4"
    const uniqueFileName = `${uuidv4()}.${extension}`

    // Convert file to buffer
    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    // Upload to MinIO private bucket
    // const objectName = await uploadToPrivateBucket(uniqueFileName, buffer, file.type, path)

    // Upload to MinIO public bucket (permanent access, no expiry)
    const objectName = await uploadToPublicBucket(uniqueFileName, buffer, file.type, path)

    // Get presigned URL (expires in 1 hour by default, can be refreshed)
    // const presignedUrl = await getPresignedUrl(objectName, 3600)
    // Get public URL (permanent, no expiry)
    const publicUrl = getPublicUrl(objectName)

    return NextResponse.json({
      success: true,
      url: publicUrl,
      objectName,
      message: UPLOAD_MESSAGES.UPLOAD_SUCCESS,
    })
  } catch (error) {
    console.error("Video upload error:", error)
    return NextResponse.json({ error: UPLOAD_MESSAGES.UPLOAD_ERROR }, { status: 500 })
  }
}
