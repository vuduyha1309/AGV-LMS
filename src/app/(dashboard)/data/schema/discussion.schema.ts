import { z } from "zod"

export const GetCourseDiscussionsSchema = z.object({
  courseId: z.string().min(1, "Course ID không được để trống"),
})

export type GetCourseDiscussionsInput = z.infer<typeof GetCourseDiscussionsSchema>

export const GetDiscussionDetailSchema = z.object({
  discussionId: z.string().min(1, "Discussion ID không được để trống"),
})

export type GetDiscussionDetailInput = z.infer<typeof GetDiscussionDetailSchema>

export const CreateDiscussionSchema = z.object({
  courseId: z.string().min(1, "Course ID không được để trống"),
  content: z.string().min(1, "Nội dung không được để trống"),
})

export type CreateDiscussionInput = z.infer<typeof CreateDiscussionSchema>

export const CreateReplySchema = z.object({
  parentId: z.string().min(1, "Parent ID không được để trống"),
  content: z.string().min(1, "Nội dung không được để trống"),
})

export type CreateReplyInput = z.infer<typeof CreateReplySchema>

export const ToggleLikeSchema = z.object({
  discussionId: z.string().min(1, "Discussion ID không được để trống"),
})

export type ToggleLikeInput = z.infer<typeof ToggleLikeSchema>
