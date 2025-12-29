/*
  Warnings:

  - You are about to drop the column `productBundle` on the `BusinessOwnerDetails` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "BusinessOwnerDetails" DROP CONSTRAINT "BusinessOwnerDetails_productBundle_fkey";

-- AlterTable
ALTER TABLE "BusinessOwnerDetails" DROP COLUMN "productBundle";
