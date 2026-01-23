import { STORAGE_PATHS, UPLOAD_CONFIG, UPLOAD_MESSAGES } from "@/lib/constants"
import { getPublicUrl, uploadToPublicBucket } from "@/lib/hooks/services/minio"
import { NextRequest, NextResponse } from "next/server"
import { v4 as uuidv4 } from "uuid"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File | null
    const path = (formData.get("path") as string) || STORAGE_PATHS.COURSE_THUMBNAILS

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    // Validate file type
    const allowedTypes: string[] = [...UPLOAD_CONFIG.ALLOWED_IMAGE_TYPES]
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({ error: UPLOAD_MESSAGES.INVALID_FILE_TYPE }, { status: 400 })
    }

    // Validate file size
    if (file.size > UPLOAD_CONFIG.MAX_IMAGE_SIZE) {
      return NextResponse.json({ error: UPLOAD_MESSAGES.FILE_TOO_LARGE }, { status: 400 })
    }

    // Generate unique filename
    const extension = file.name.split(".").pop() || "jpg"
    const uniqueFileName = `${uuidv4()}.${extension}`

    // Convert file to buffer
    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    // Upload to MinIO public bucket
    const objectName = await uploadToPublicBucket(uniqueFileName, buffer, file.type, path)

    // Get public URL
    const url = getPublicUrl(objectName)

    return NextResponse.json({
      success: true,
      url,
      objectName,
      message: UPLOAD_MESSAGES.UPLOAD_SUCCESS,
    })
  } catch (error) {
    console.error("Upload error:", error)
    return NextResponse.json({ error: UPLOAD_MESSAGES.UPLOAD_ERROR }, { status: 500 })
  }
}
