/*
  Warnings:

  - The values [ESSAY] on the enum `AssignmentType` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `assignmentType` on the `assignments` table. All the data in the column will be lost.
  - Added the required column `createBy` to the `assignments` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `assignments` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
BEGIN;
ALTER TABLE "assignments" DROP COLUMN "assignmentType";
COMMIT;

-- AlterTable
ALTER TABLE "assignments"
ADD COLUMN     "createBy" TEXT NOT NULL DEFAULT 'system',
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;
