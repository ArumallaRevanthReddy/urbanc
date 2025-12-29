/*
  Warnings:

  - You are about to drop the column `businessId` on the `ServiceSkills` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[name]` on the table `ServiceSkills` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `image` to the `ServiceCategory` table without a default value. This is not possible if the table is not empty.
  - Added the required column `image` to the `ServiceSubCategory` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "ServiceSkills" DROP CONSTRAINT "ServiceSkills_businessId_fkey";

-- DropIndex
DROP INDEX "ServiceSkills_name_businessId_key";

-- AlterTable
ALTER TABLE "ServiceCategory" DROP COLUMN "image",
ADD COLUMN     "image" BOOLEAN NOT NULL;

-- AlterTable
ALTER TABLE "ServiceSkills" DROP COLUMN "businessId";

-- AlterTable
ALTER TABLE "ServiceSubCategory" DROP COLUMN "image",
ADD COLUMN     "image" BOOLEAN NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "ServiceSkills_name_key" ON "ServiceSkills"("name");
