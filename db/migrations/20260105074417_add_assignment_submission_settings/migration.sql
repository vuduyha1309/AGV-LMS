-- AlterTable
ALTER TABLE "assignments" ADD COLUMN     "canSubmitLate" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "requiresFileUpload" BOOLEAN NOT NULL DEFAULT true;
