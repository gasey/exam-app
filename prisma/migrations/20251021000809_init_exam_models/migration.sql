/*
  Warnings:

  - A unique constraint covering the columns `[examId,text]` on the table `Question` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE INDEX "Question_examId_idx" ON "Question"("examId");

-- CreateIndex
CREATE UNIQUE INDEX "Question_examId_text_key" ON "Question"("examId", "text");
