/*
  Warnings:

  - You are about to drop the `BusinessOwner` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "BusinessOwner" DROP CONSTRAINT "BusinessOwner_businessId_fkey";

-- DropForeignKey
ALTER TABLE "BusinessOwner" DROP CONSTRAINT "BusinessOwner_email_fkey";

-- DropTable
DROP TABLE "BusinessOwner";

-- CreateTable
CREATE TABLE "AuthBusinessOwner" (
    "email" TEXT NOT NULL,
    "businessId" INTEGER
);

-- CreateIndex
CREATE UNIQUE INDEX "AuthBusinessOwner_email_key" ON "AuthBusinessOwner"("email");

-- CreateIndex
CREATE UNIQUE INDEX "AuthBusinessOwner_businessId_key" ON "AuthBusinessOwner"("businessId");

-- AddForeignKey
ALTER TABLE "AuthBusinessOwner" ADD CONSTRAINT "AuthBusinessOwner_email_fkey" FOREIGN KEY ("email") REFERENCES "AuthUser"("email") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AuthBusinessOwner" ADD CONSTRAINT "AuthBusinessOwner_businessId_fkey" FOREIGN KEY ("businessId") REFERENCES "ProductCredentials"("businessId") ON DELETE SET NULL ON UPDATE CASCADE;
