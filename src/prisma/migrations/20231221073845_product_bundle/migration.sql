/*
  Warnings:

  - Changed the type of `productBundle` on the `BusinessOwnerDetails` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- DropForeignKey
ALTER TABLE "BusinessOwnerDetails" DROP CONSTRAINT "BusinessOwnerDetails_productBundle_fkey";

-- AlterTable
ALTER TABLE "BusinessOwnerDetails" DROP COLUMN "productBundle",
ADD COLUMN     "productBundle" INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE "BusinessOwnerDetails" ADD CONSTRAINT "BusinessOwnerDetails_productBundle_fkey" FOREIGN KEY ("productBundle") REFERENCES "ProductBundle"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
