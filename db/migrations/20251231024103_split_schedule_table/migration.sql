/*
  Warnings:

  - You are about to drop the column `eventId` on the `attendances` table. All the data in the column will be lost.
  - You are about to drop the `schedule_events` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[userId,classSessionId]` on the table `attendances` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[userId,examSessionId]` on the table `attendances` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateEnum
CREATE TYPE "ClassType" AS ENUM ('LECTURE', 'PRACTICE', 'TUTORIAL');

-- CreateEnum
CREATE TYPE "ExamType" AS ENUM ('QUIZ', 'MIDTERM', 'FINAL', 'DEFENSE');

-- CreateEnum
CREATE TYPE "LogAction" AS ENUM ('CREATE', 'UPDATE', 'DELETE', 'LOGIN', 'LOGOUT', 'SUBMIT', 'GRADE', 'EXPORT', 'VIEW_SENSITIVE');

-- CreateEnum
CREATE TYPE "EntityType" AS ENUM ('USER', 'COURSE', 'LESSON', 'EXAM', 'SUBMISSION', 'SYSTEM');

-- DropForeignKey
ALTER TABLE "attendances" DROP CONSTRAINT "attendances_eventId_fkey";

-- DropForeignKey
ALTER TABLE "schedule_events" DROP CONSTRAINT "schedule_events_courseId_fkey";

-- DropIndex
DROP INDEX "attendances_eventId_userId_key";

-- AlterTable
ALTER TABLE "attendances" DROP COLUMN "eventId",
ADD COLUMN     "checkInTime" TIMESTAMP(3) DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "classSessionId" TEXT,
ADD COLUMN     "examSessionId" TEXT;

-- DropTable
DROP TABLE "schedule_events";

-- DropEnum
DROP TYPE "EventType";

-- CreateTable
CREATE TABLE "class_sessions" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "courseId" TEXT NOT NULL,
    "startTime" TIMESTAMP(3) NOT NULL,
    "endTime" TIMESTAMP(3) NOT NULL,
    "location" TEXT,
    "type" "ClassType" NOT NULL DEFAULT 'LECTURE',
    "instructorId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "class_sessions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "exam_sessions" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "courseId" TEXT NOT NULL,
    "startTime" TIMESTAMP(3) NOT NULL,
    "endTime" TIMESTAMP(3) NOT NULL,
    "location" TEXT,
    "type" "ExamType" NOT NULL DEFAULT 'MIDTERM',
    "proctorInfo" TEXT,
    "maxScore" DOUBLE PRECISION DEFAULT 10,
    "rules" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "exam_sessions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "system_activity_logs" (
    "id" TEXT NOT NULL,
    "actorId" TEXT,
    "action" "LogAction" NOT NULL,
    "entityType" "EntityType" NOT NULL,
    "entityId" TEXT,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "system_activity_logs_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "class_sessions_courseId_idx" ON "class_sessions"("courseId");

-- CreateIndex
CREATE INDEX "class_sessions_startTime_idx" ON "class_sessions"("startTime");

-- CreateIndex
CREATE INDEX "exam_sessions_courseId_idx" ON "exam_sessions"("courseId");

-- CreateIndex
CREATE INDEX "exam_sessions_startTime_idx" ON "exam_sessions"("startTime");

-- CreateIndex
CREATE INDEX "system_activity_logs_actorId_idx" ON "system_activity_logs"("actorId");

-- CreateIndex
CREATE INDEX "system_activity_logs_entityType_entityId_idx" ON "system_activity_logs"("entityType", "entityId");

-- CreateIndex
CREATE INDEX "system_activity_logs_createdAt_idx" ON "system_activity_logs"("createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "attendances_userId_classSessionId_key" ON "attendances"("userId", "classSessionId");

-- CreateIndex
CREATE UNIQUE INDEX "attendances_userId_examSessionId_key" ON "attendances"("userId", "examSessionId");

-- AddForeignKey
ALTER TABLE "class_sessions" ADD CONSTRAINT "class_sessions_courseId_fkey" FOREIGN KEY ("courseId") REFERENCES "courses"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "class_sessions" ADD CONSTRAINT "class_sessions_instructorId_fkey" FOREIGN KEY ("instructorId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "exam_sessions" ADD CONSTRAINT "exam_sessions_courseId_fkey" FOREIGN KEY ("courseId") REFERENCES "courses"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "attendances" ADD CONSTRAINT "attendances_classSessionId_fkey" FOREIGN KEY ("classSessionId") REFERENCES "class_sessions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "attendances" ADD CONSTRAINT "attendances_examSessionId_fkey" FOREIGN KEY ("examSessionId") REFERENCES "exam_sessions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "system_activity_logs" ADD CONSTRAINT "system_activity_logs_actorId_fkey" FOREIGN KEY ("actorId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
