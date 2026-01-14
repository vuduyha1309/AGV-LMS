/*
  Warnings:

  - The values [QUIZ] on the enum `LessonType` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "LessonType_new" AS ENUM ('VIDEO', 'TEXT', 'ASSIGNMENT');
ALTER TABLE "lessons" ALTER COLUMN "type" DROP DEFAULT;
ALTER TABLE "lessons" ALTER COLUMN "type" TYPE "LessonType_new" USING ("type"::text::"LessonType_new");
ALTER TYPE "LessonType" RENAME TO "LessonType_old";
ALTER TYPE "LessonType_new" RENAME TO "LessonType";
DROP TYPE "LessonType_old";
ALTER TABLE "lessons" ALTER COLUMN "type" SET DEFAULT 'VIDEO';
COMMIT;

-- AlterTable
ALTER TABLE "assignment_questions" ALTER COLUMN "question" DROP NOT NULL;
