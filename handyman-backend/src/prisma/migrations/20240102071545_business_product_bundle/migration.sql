/*
  Warnings:

  - You are about to drop the column `isYearly` on the `BusinessProductBundle` table. All the data in the column will be lost.
  - You are about to drop the column `subscriptionStartDate` on the `BusinessProductBundle` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "BusinessProductBundle" DROP COLUMN "isYearly",
DROP COLUMN "subscriptionStartDate";
