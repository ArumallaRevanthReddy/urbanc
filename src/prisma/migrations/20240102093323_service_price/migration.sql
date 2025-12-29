-- CreateTable
CREATE TABLE "BusinessServicePrice" (
    "businessId" INTEGER NOT NULL,
    "skillId" INTEGER NOT NULL,
    "price" INTEGER NOT NULL,
    "estimatedTime" TEXT NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "BusinessServicePrice_skillId_businessId_key" ON "BusinessServicePrice"("skillId", "businessId");

-- AddForeignKey
ALTER TABLE "BusinessServicePrice" ADD CONSTRAINT "BusinessServicePrice_businessId_fkey" FOREIGN KEY ("businessId") REFERENCES "ProductCredentials"("businessId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BusinessServicePrice" ADD CONSTRAINT "BusinessServicePrice_skillId_fkey" FOREIGN KEY ("skillId") REFERENCES "ServiceSkills"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
