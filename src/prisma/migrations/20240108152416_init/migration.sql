/*
  Warnings:

  - Added the required column `productBundle` to the `BusinessProductBundle` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "BusinessProductBundle" ADD COLUMN     "productBundle" INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE "BusinessProductBundle" ADD CONSTRAINT "BusinessProductBundle_productBundle_fkey" FOREIGN KEY ("productBundle") REFERENCES "ProductBundle"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
