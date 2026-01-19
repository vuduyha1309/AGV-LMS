/*
  Warnings:

  - The values [INITIAL] on the enum `AssignmentStatus` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "AssignmentStatus_new" AS ENUM ('DRAFT', 'PUBLISHED');
ALTER TABLE "assignments" ALTER COLUMN "assignmentStatus" DROP DEFAULT;
ALTER TABLE "assignments" ALTER COLUMN "assignmentStatus" TYPE "AssignmentStatus_new" USING ("assignmentStatus"::text::"AssignmentStatus_new");
ALTER TYPE "AssignmentStatus" RENAME TO "AssignmentStatus_old";
ALTER TYPE "AssignmentStatus_new" RENAME TO "AssignmentStatus";
DROP TYPE "AssignmentStatus_old";
ALTER TABLE "assignments" ALTER COLUMN "assignmentStatus" SET DEFAULT 'DRAFT';
COMMIT;

-- AlterTable
ALTER TABLE "assignments" ADD COLUMN     "shouldShuffleQuestions" BOOLEAN NOT NULL DEFAULT false,
ALTER COLUMN "assignmentStatus" SET DEFAULT 'DRAFT';
