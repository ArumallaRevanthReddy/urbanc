/*
  Warnings:

  - Added the required column `isdeleted` to the `BusinessBranchOffice` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "BusinessBranchOffice" ADD COLUMN     "isdeleted" BOOLEAN NOT NULL;
