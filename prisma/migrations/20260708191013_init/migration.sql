-- CreateTable
CREATE TABLE "Analysis" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "clientName" TEXT NOT NULL,
    "projectName" TEXT NOT NULL,
    "prompt" TEXT NOT NULL,
    "features" TEXT NOT NULL,
    "entities" TEXT NOT NULL,
    "api" TEXT NOT NULL,
    "questions" TEXT NOT NULL,
    "risks" TEXT NOT NULL,
    "complexity" TEXT NOT NULL,
    "duration" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
