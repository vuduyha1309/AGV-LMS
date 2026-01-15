/*
  Warnings:

  - The values [PENDING] on the enum `SubmissionStatus` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "LogAction" ADD VALUE 'ENROLL';
ALTER TYPE "LogAction" ADD VALUE 'UNENROLL';
ALTER TYPE "LogAction" ADD VALUE 'COMPLETE';
ALTER TYPE "LogAction" ADD VALUE 'PUBLISH';
ALTER TYPE "LogAction" ADD VALUE 'ARCHIVE';

-- AlterEnum
BEGIN;
CREATE TYPE "SubmissionStatus_new" AS ENUM ('NOT_ASSIGNED', 'NOT_SUBMITTED', 'SUBMITTED', 'GRADED', 'LATE');
ALTER TABLE "submissions" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "submissions" ALTER COLUMN "status" TYPE "SubmissionStatus_new" USING ("status"::text::"SubmissionStatus_new");
ALTER TYPE "SubmissionStatus" RENAME TO "SubmissionStatus_old";
ALTER TYPE "SubmissionStatus_new" RENAME TO "SubmissionStatus";
DROP TYPE "SubmissionStatus_old";
ALTER TABLE "submissions" ALTER COLUMN "status" SET DEFAULT 'SUBMITTED';
COMMIT;

-- AlterTable
ALTER TABLE "courses" ADD COLUMN     "draftMetadata" JSONB;
