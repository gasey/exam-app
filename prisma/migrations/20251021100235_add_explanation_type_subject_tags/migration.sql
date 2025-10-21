-- AlterTable
ALTER TABLE "Question" ADD COLUMN     "difficulty" INTEGER,
ADD COLUMN     "explanation" TEXT,
ADD COLUMN     "subject" TEXT,
ADD COLUMN     "tags" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN     "type" TEXT;
