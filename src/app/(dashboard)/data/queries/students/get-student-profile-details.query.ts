import { resolver } from "@blitzjs/rpc"
import { NotFoundError } from "blitz"
import db from "db"
import { z } from "zod"

const GetStudentProfileSchema = z.object({
  studentId: z.string(),
})

export default resolver.pipe(
  resolver.authorize(),
  resolver.zod(GetStudentProfileSchema),
  async ({ studentId }) => {
    const student = await db.user.findFirst({
      where: { id: studentId },
      select: {
        id: true,
        name: true,
        email: true,
        image: true,
      },
    })

    if (!student) throw new NotFoundError("Student not found")

    return student
  }
)
