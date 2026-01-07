/*
  Warnings:

  - You are about to drop the column `fileUrl` on the `assignment_files` table. All the data in the column will be lost.
  - You are about to drop the column `fileUrl` on the `submission_files` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[objectKey]` on the table `assignment_files` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[objectKey]` on the table `submission_files` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `objectKey` to the `assignment_files` table without a default value. This is not possible if the table is not empty.
  - Added the required column `objectKey` to the `submission_files` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "assignment_files" DROP COLUMN "fileUrl",
ADD COLUMN     "objectKey" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "submission_files" DROP COLUMN "fileUrl",
ADD COLUMN     "objectKey" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "assignment_files_objectKey_key" ON "assignment_files"("objectKey");

-- CreateIndex
CREATE UNIQUE INDEX "submission_files_objectKey_key" ON "submission_files"("objectKey");
