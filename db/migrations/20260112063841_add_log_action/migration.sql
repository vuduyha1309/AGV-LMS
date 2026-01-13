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
