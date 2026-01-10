-- AlterTable
ALTER TABLE "lessons" ADD COLUMN     "assignmentId" TEXT;

-- AlterTable
ALTER TABLE "submissions" ADD COLUMN     "lessonId" TEXT;

-- CreateIndex
CREATE INDEX "lessons_assignmentId_idx" ON "lessons"("assignmentId");

-- CreateIndex
CREATE INDEX "submissions_lessonId_idx" ON "submissions"("lessonId");

-- AddForeignKey
ALTER TABLE "lessons" ADD CONSTRAINT "lessons_assignmentId_fkey" FOREIGN KEY ("assignmentId") REFERENCES "assignments"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "submissions" ADD CONSTRAINT "submissions_lessonId_fkey" FOREIGN KEY ("lessonId") REFERENCES "lessons"("id") ON DELETE SET NULL ON UPDATE CASCADE;
