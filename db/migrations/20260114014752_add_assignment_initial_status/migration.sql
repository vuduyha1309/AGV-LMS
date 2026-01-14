-- AlterEnum
ALTER TYPE "AssignmentStatus" ADD VALUE 'INITIAL';

-- Step 2: Ensure all constraints are satisfied before using new enum
-- Step 3: Now set defaults and modify columns that use this enum
ALTER TABLE "assignments" 
RENAME COLUMN "createBy" TO "createdBy";

ALTER TABLE "assignments"
ALTER COLUMN "title" DROP NOT NULL,
ALTER COLUMN "duration" DROP NOT NULL;

-- CommitVERSION

