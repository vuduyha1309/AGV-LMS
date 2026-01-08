-- DropIndex
DROP INDEX IF EXISTS "assignment_files_objectKey_key";

-- CreateIndex
CREATE UNIQUE INDEX "assignment_files_assignmentId_objectKey_key" ON "assignment_files"("assignmentId", "objectKey");
