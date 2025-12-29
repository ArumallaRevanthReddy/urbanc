/*
  Warnings:

  - You are about to drop the column `businessId` on the `AuthUser` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "AuthUser" DROP CONSTRAINT "AuthUser_businessId_fkey";

-- AlterTable
ALTER TABLE "AuthUser" DROP COLUMN "businessId";

-- CreateTable
CREATE TABLE "BusinessOwner" (
    "email" TEXT NOT NULL,
    "businessId" INTEGER
);

-- CreateIndex
CREATE UNIQUE INDEX "BusinessOwner_email_key" ON "BusinessOwner"("email");

-- CreateIndex
CREATE UNIQUE INDEX "BusinessOwner_businessId_key" ON "BusinessOwner"("businessId");

-- AddForeignKey
ALTER TABLE "BusinessOwner" ADD CONSTRAINT "BusinessOwner_email_fkey" FOREIGN KEY ("email") REFERENCES "AuthUser"("email") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BusinessOwner" ADD CONSTRAINT "BusinessOwner_businessId_fkey" FOREIGN KEY ("businessId") REFERENCES "ProductCredentials"("businessId") ON DELETE SET NULL ON UPDATE CASCADE;
