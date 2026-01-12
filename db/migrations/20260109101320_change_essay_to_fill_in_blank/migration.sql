/*
  Warnings:

  - The values [ESSAY,MULTIPLE_CHOICE] on the enum `AssignmentType` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `courseId` on the `assignments` table. All the data in the column will be lost.
  - You are about to drop the column `deadline` on the `assignments` table. All the data in the column will be lost.
  - You are about to drop the column `content` on the `submissions` table. All the data in the column will be lost.
  - Added the required column `duration` to the `assignments` table without a default value. This is not possible if the table is not empty.
  - Made the column `assignmentType` on table `assignments` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "AssignmentType_new" AS ENUM ('QUIZ', 'FILL_IN_BLANK');
ALTER TABLE "assignments" ALTER COLUMN "assignmentType" TYPE "AssignmentType_new" USING ("assignmentType"::text::"AssignmentType_new");
ALTER TYPE "AssignmentType" RENAME TO "AssignmentType_old";
ALTER TYPE "AssignmentType_new" RENAME TO "AssignmentType";
DROP TYPE "AssignmentType_old";
COMMIT;

-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "NotificationType" ADD VALUE 'ASSIGNMENT_SUBMITTED';
ALTER TYPE "NotificationType" ADD VALUE 'ASSIGNMENT_GRADED';

-- DropForeignKey
ALTER TABLE "assignments" DROP CONSTRAINT "assignments_courseId_fkey";

-- DropIndex
DROP INDEX "assignments_courseId_idx";

-- AlterTable
ALTER TABLE "assignments" DROP COLUMN "courseId",
DROP COLUMN "deadline",
ADD COLUMN     "duration" INTEGER NOT NULL,
ADD COLUMN     "tags" TEXT[] DEFAULT ARRAY[]::TEXT[],
ALTER COLUMN "assignmentType" SET NOT NULL,
ALTER COLUMN "assignmentType" SET DEFAULT 'QUIZ',
ALTER COLUMN "shouldRequireFileUpload" DROP NOT NULL;

-- AlterTable
ALTER TABLE "notifications" ADD COLUMN     "submissionId" TEXT;

-- AlterTable
ALTER TABLE "submissions" DROP COLUMN "content";

-- CreateTable
CREATE TABLE "assignment_questions" (
    "id" TEXT NOT NULL,
    "assignmentId" TEXT NOT NULL,
    "question" TEXT NOT NULL,
    "content" JSONB,
    "answer" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "assignment_questions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "submission_answers" (
    "id" TEXT NOT NULL,
    "submissionId" TEXT NOT NULL,
    "assignmentQuestionId" TEXT NOT NULL,
    "answer" JSONB,

    CONSTRAINT "submission_answers_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "assignment_questions_assignmentId_idx" ON "assignment_questions"("assignmentId");

-- CreateIndex
CREATE INDEX "notifications_submissionId_idx" ON "notifications"("submissionId");

-- AddForeignKey
ALTER TABLE "assignment_questions" ADD CONSTRAINT "assignment_questions_assignmentId_fkey" FOREIGN KEY ("assignmentId") REFERENCES "assignments"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "submission_answers" ADD CONSTRAINT "submission_answers_submissionId_fkey" FOREIGN KEY ("submissionId") REFERENCES "submissions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "submission_answers" ADD CONSTRAINT "submission_answers_assignmentQuestionId_fkey" FOREIGN KEY ("assignmentQuestionId") REFERENCES "assignment_questions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "notifications" ADD CONSTRAINT "notifications_submissionId_fkey" FOREIGN KEY ("submissionId") REFERENCES "submissions"("id") ON DELETE CASCADE ON UPDATE CASCADE;
