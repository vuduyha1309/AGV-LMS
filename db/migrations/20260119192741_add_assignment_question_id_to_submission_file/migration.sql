-- AlterTable
ALTER TABLE "submission_files" ADD COLUMN     "assignmentQuestionId" TEXT;

-- CreateIndex
CREATE INDEX "submission_files_assignmentQuestionId_idx" ON "submission_files"("assignmentQuestionId");

-- AddForeignKey
ALTER TABLE "submission_files" ADD CONSTRAINT "submission_files_assignmentQuestionId_fkey" FOREIGN KEY ("assignmentQuestionId") REFERENCES "assignment_questions"("id") ON DELETE SET NULL ON UPDATE CASCADE;
