/*
  Warnings:

  - The values [ESSAY] on the enum `AssignmentType` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "AssignmentType_new" AS ENUM ('QUIZ', 'FILL_IN_BLANK');
ALTER TYPE "AssignmentType" RENAME TO "AssignmentType_old";
ALTER TYPE "AssignmentType_new" RENAME TO "AssignmentType";
DROP TYPE "AssignmentType_old";
COMMIT;

-- AlterTable
ALTER TABLE "assignments" ALTER COLUMN "createBy" DROP DEFAULT,
ALTER COLUMN "updatedAt" DROP DEFAULT;
