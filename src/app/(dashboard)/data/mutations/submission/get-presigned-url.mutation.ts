import { getPresignedUrl } from "@/app/hooks/services/minio"
import { SUBMISSION_ERROR_MESSAGES } from "@/lib/constants/submission.constants"
import { Ctx } from "blitz"

export default async function getPresignedUrlMutation(objectKey: string, _ctx?: Ctx) {
  try {
    if (!objectKey) {
      throw new Error(SUBMISSION_ERROR_MESSAGES.PRESIGNED_URL_KEY_REQUIRED)
    }

    const presignedUrl = await getPresignedUrl(objectKey, 3600)
    return { url: presignedUrl }
  } catch (error) {
    console.error(error)
    throw new Error(SUBMISSION_ERROR_MESSAGES.FAILED_TO_GENERATE_PRESIGNED_URL)
  }
}
