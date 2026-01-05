/*
  Warnings:

  - You are about to drop the column `requiresFileUpload` on the `assignments` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "assignments" DROP COLUMN "requiresFileUpload",
ADD COLUMN     "shouldRequireFileUpload" BOOLEAN NOT NULL DEFAULT true;
