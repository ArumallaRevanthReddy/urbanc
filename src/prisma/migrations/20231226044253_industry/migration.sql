/*
  Warnings:

  - You are about to drop the column `image` on the `BusinessServiceIndustry` table. All the data in the column will be lost.
  - You are about to drop the column `isDefault` on the `ServiceIndustry` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[description,name]` on the table `ServiceIndustry` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `image` to the `ServiceIndustry` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "ServiceCategory" DROP CONSTRAINT "ServiceCategory_industryId_fkey";

-- DropIndex
DROP INDEX "ServiceIndustry_description_name_isDefault_key";

-- AlterTable
ALTER TABLE "BusinessServiceIndustry" DROP COLUMN "image";

-- AlterTable
ALTER TABLE "ServiceIndustry" DROP COLUMN "isDefault",
ADD COLUMN     "image" BOOLEAN NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "ServiceIndustry_description_name_key" ON "ServiceIndustry"("description", "name");

-- AddForeignKey
ALTER TABLE "ServiceCategory" ADD CONSTRAINT "ServiceCategory_industryId_fkey" FOREIGN KEY ("industryId") REFERENCES "ServiceIndustry"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
