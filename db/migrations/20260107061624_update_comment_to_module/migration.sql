/*
  Warnings:

  - You are about to drop the column `lessonId` on the `comments` table. All the data in the column will be lost.
  - The `duration` column on the `courses` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `duration` column on the `lessons` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - Added the required column `moduleId` to the `comments` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "comments" DROP CONSTRAINT "comments_lessonId_fkey";

-- DropIndex
DROP INDEX "comments_lessonId_idx";

-- AlterTable
ALTER TABLE "comments" DROP COLUMN "lessonId",
ADD COLUMN     "moduleId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "courses" DROP COLUMN "duration",
ADD COLUMN     "duration" INTEGER;

-- AlterTable
ALTER TABLE "lessons" DROP COLUMN "duration",
ADD COLUMN     "duration" INTEGER;

-- CreateIndex
CREATE INDEX "comments_moduleId_idx" ON "comments"("moduleId");

-- AddForeignKey
ALTER TABLE "comments" ADD CONSTRAINT "comments_moduleId_fkey" FOREIGN KEY ("moduleId") REFERENCES "modules"("id") ON DELETE CASCADE ON UPDATE CASCADE;
