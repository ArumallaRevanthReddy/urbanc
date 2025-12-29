-- CreateTable
CREATE TABLE "UserPermission" (
    "id" SERIAL NOT NULL,
    "fullAccess" BOOLEAN NOT NULL,

    CONSTRAINT "UserPermission_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "UserRole" (
    "id" SERIAL NOT NULL,
    "groupName" TEXT NOT NULL,
    "permissions" INTEGER NOT NULL,

    CONSTRAINT "UserRole_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AuthUser" (
    "email" TEXT NOT NULL,
    "pwd" TEXT NOT NULL,
    "roleId" INTEGER NOT NULL,
    "businessId" INTEGER,

    CONSTRAINT "AuthUser_pkey" PRIMARY KEY ("email")
);

-- CreateTable
CREATE TABLE "ProductBundle" (
    "id" SERIAL NOT NULL,
    "bundleType" TEXT NOT NULL,
    "description" TEXT,
    "tradieLicenseCost" INTEGER,
    "managerLicenseCost" INTEGER,
    "annualDiscount" INTEGER,
    "monthlyDiscount" INTEGER,
    "validity" TEXT,

    CONSTRAINT "ProductBundle_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProductBundle_Features" (
    "bundleId" INTEGER NOT NULL,
    "jobSchedulingAndMonitoring" BOOLEAN NOT NULL,
    "routePlanningAndTracking" BOOLEAN NOT NULL,
    "assetManagement" BOOLEAN NOT NULL,

    CONSTRAINT "ProductBundle_Features_pkey" PRIMARY KEY ("bundleId")
);

-- CreateTable
CREATE TABLE "ProductBundle_Discount" (
    "bundleId" INTEGER NOT NULL,
    "timeperiodId" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "discount" INTEGER NOT NULL,

    CONSTRAINT "ProductBundle_Discount_pkey" PRIMARY KEY ("bundleId")
);

-- CreateTable
CREATE TABLE "ProductCredentials" (
    "email" TEXT NOT NULL,
    "licenseKey" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL,
    "businessId" SERIAL NOT NULL
);

-- CreateTable
CREATE TABLE "BusinessOwnerDetails" (
    "businessId" INTEGER NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "productBundle" TEXT NOT NULL,

    CONSTRAINT "BusinessOwnerDetails_pkey" PRIMARY KEY ("businessId")
);

-- CreateTable
CREATE TABLE "BusinessDetails" (
    "businessId" INTEGER NOT NULL,
    "businessName" TEXT NOT NULL,
    "businessType" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "ABN" INTEGER NOT NULL,
    "TFN" INTEGER NOT NULL,

    CONSTRAINT "BusinessDetails_pkey" PRIMARY KEY ("businessId")
);

-- CreateTable
CREATE TABLE "Country" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "Country_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "State" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "countryId" INTEGER NOT NULL,

    CONSTRAINT "State_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BusinessAddress" (
    "id" SERIAL NOT NULL,
    "stateId" INTEGER NOT NULL,
    "address" TEXT NOT NULL,

    CONSTRAINT "BusinessAddress_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BusinessBranchOffice" (
    "addressId" INTEGER NOT NULL,
    "businessId" INTEGER NOT NULL,

    CONSTRAINT "BusinessBranchOffice_pkey" PRIMARY KEY ("addressId","businessId")
);

-- CreateTable
CREATE TABLE "BusinessMainOffice" (
    "addressId" INTEGER NOT NULL,
    "businessId" INTEGER NOT NULL,

    CONSTRAINT "BusinessMainOffice_pkey" PRIMARY KEY ("addressId","businessId")
);

-- CreateTable
CREATE TABLE "CalendarTimePeriod" (
    "id" SERIAL NOT NULL,
    "startTime" TEXT NOT NULL,
    "endTime" TEXT NOT NULL,

    CONSTRAINT "CalendarTimePeriod_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CalendarWorkshift" (
    "id" SERIAL NOT NULL,
    "workshiftName" TEXT NOT NULL,
    "businessId" INTEGER NOT NULL,
    "shiftId" INTEGER NOT NULL,

    CONSTRAINT "CalendarWorkshift_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CalendarBreakTime" (
    "workshiftId" INTEGER NOT NULL,
    "breakId" INTEGER NOT NULL,

    CONSTRAINT "CalendarBreakTime_pkey" PRIMARY KEY ("workshiftId","breakId")
);

-- CreateTable
CREATE TABLE "CalendarHoliday" (
    "id" SERIAL NOT NULL,
    "locationId" INTEGER NOT NULL,
    "holidayName" TEXT NOT NULL,
    "holidayDate" TEXT NOT NULL,
    "holidayType" TEXT NOT NULL,

    CONSTRAINT "CalendarHoliday_pkey" PRIMARY KEY ("holidayDate","holidayName","locationId")
);

-- CreateTable
CREATE TABLE "BusinessHoliday" (
    "businessId" INTEGER NOT NULL,
    "holidayId" INTEGER NOT NULL,

    CONSTRAINT "BusinessHoliday_pkey" PRIMARY KEY ("businessId","holidayId")
);

-- CreateTable
CREATE TABLE "EmployeeProfile" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "businessId" INTEGER NOT NULL,

    CONSTRAINT "EmployeeProfile_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CalendarLeaves" (
    "businessId" INTEGER NOT NULL,
    "year" INTEGER NOT NULL,
    "profileId" INTEGER NOT NULL,
    "annualLeave" INTEGER NOT NULL,
    "sickLeave" INTEGER NOT NULL,
    "bereavementLeave" INTEGER NOT NULL,

    CONSTRAINT "CalendarLeaves_pkey" PRIMARY KEY ("year","profileId","businessId")
);

-- CreateTable
CREATE TABLE "FinancialBankDetails" (
    "id" SERIAL NOT NULL,
    "bsb" TEXT NOT NULL,
    "accountNo" TEXT NOT NULL,
    "bankName" TEXT NOT NULL,

    CONSTRAINT "FinancialBankDetails_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BusinessBankDetails" (
    "businessId" INTEGER NOT NULL,
    "bankId" INTEGER NOT NULL
);

-- CreateTable
CREATE TABLE "FinancialAccountingDetails" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,

    CONSTRAINT "FinancialAccountingDetails_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BusinessAccountingDetails" (
    "businessId" INTEGER NOT NULL,
    "accountingId" INTEGER NOT NULL,
    "apiKeyId" TEXT NOT NULL,
    "apiKeySecret" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "FinancialPaymentGatewayDetails" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,

    CONSTRAINT "FinancialPaymentGatewayDetails_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BusinessPaymentGatewayDetails" (
    "businessId" INTEGER NOT NULL,
    "paymentGatewayId" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "apiKeyId" TEXT NOT NULL,
    "apiKeySecret" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "FinancialDigitalWalletDetails" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,

    CONSTRAINT "FinancialDigitalWalletDetails_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "BusinessDigitalWalletDetails" (
    "businessId" INTEGER NOT NULL,
    "walletId" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "apiKeyId" TEXT NOT NULL,
    "apiKeySecret" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "BusinessProductBundle" (
    "businessId" INTEGER NOT NULL,
    "tradieLicensesNo" INTEGER NOT NULL,
    "managerLicensesNo" INTEGER NOT NULL,
    "subscriptionStartDate" TEXT NOT NULL,
    "isYearly" BOOLEAN NOT NULL
);

-- CreateTable
CREATE TABLE "BusinessServiceIndustry" (
    "id" SERIAL NOT NULL,
    "businessId" INTEGER,
    "industryId" INTEGER NOT NULL,
    "image" BOOLEAN NOT NULL,

    CONSTRAINT "BusinessServiceIndustry_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ServiceIndustry" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "isDefault" BOOLEAN NOT NULL,

    CONSTRAINT "ServiceIndustry_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ServiceCategory" (
    "id" SERIAL NOT NULL,
    "industryId" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "image" TEXT,

    CONSTRAINT "ServiceCategory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ServiceSubCategory" (
    "id" SERIAL NOT NULL,
    "categoryId" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "image" TEXT,
    "actualPrice" INTEGER NOT NULL,
    "priceForCustomer" INTEGER NOT NULL,
    "estimatedTime" TEXT NOT NULL,

    CONSTRAINT "ServiceSubCategory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ServiceSubCategory_Skills" (
    "skillId" INTEGER NOT NULL,
    "subCategoryId" INTEGER NOT NULL
);

-- CreateTable
CREATE TABLE "ServiceSkills" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "businessId" INTEGER NOT NULL,

    CONSTRAINT "ServiceSkills_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ProductBundle_bundleType_key" ON "ProductBundle"("bundleType");

-- CreateIndex
CREATE UNIQUE INDEX "ProductBundle_Features_jobSchedulingAndMonitoring_routePlan_key" ON "ProductBundle_Features"("jobSchedulingAndMonitoring", "routePlanningAndTracking", "assetManagement");

-- CreateIndex
CREATE UNIQUE INDEX "ProductBundle_Discount_bundleId_timeperiodId_key" ON "ProductBundle_Discount"("bundleId", "timeperiodId");

-- CreateIndex
CREATE UNIQUE INDEX "ProductBundle_Discount_bundleId_name_key" ON "ProductBundle_Discount"("bundleId", "name");

-- CreateIndex
CREATE UNIQUE INDEX "ProductCredentials_email_key" ON "ProductCredentials"("email");

-- CreateIndex
CREATE UNIQUE INDEX "ProductCredentials_licenseKey_key" ON "ProductCredentials"("licenseKey");

-- CreateIndex
CREATE UNIQUE INDEX "ProductCredentials_businessId_key" ON "ProductCredentials"("businessId");

-- CreateIndex
CREATE UNIQUE INDEX "Country_name_key" ON "Country"("name");

-- CreateIndex
CREATE UNIQUE INDEX "State_name_countryId_key" ON "State"("name", "countryId");

-- CreateIndex
CREATE UNIQUE INDEX "CalendarTimePeriod_startTime_endTime_key" ON "CalendarTimePeriod"("startTime", "endTime");

-- CreateIndex
CREATE UNIQUE INDEX "CalendarWorkshift_workshiftName_businessId_key" ON "CalendarWorkshift"("workshiftName", "businessId");

-- CreateIndex
CREATE UNIQUE INDEX "CalendarHoliday_id_key" ON "CalendarHoliday"("id");

-- CreateIndex
CREATE UNIQUE INDEX "EmployeeProfile_name_key" ON "EmployeeProfile"("name");

-- CreateIndex
CREATE UNIQUE INDEX "FinancialBankDetails_accountNo_key" ON "FinancialBankDetails"("accountNo");

-- CreateIndex
CREATE UNIQUE INDEX "BusinessBankDetails_businessId_key" ON "BusinessBankDetails"("businessId");

-- CreateIndex
CREATE UNIQUE INDEX "FinancialAccountingDetails_name_key" ON "FinancialAccountingDetails"("name");

-- CreateIndex
CREATE UNIQUE INDEX "BusinessAccountingDetails_businessId_accountingId_key" ON "BusinessAccountingDetails"("businessId", "accountingId");

-- CreateIndex
CREATE UNIQUE INDEX "FinancialPaymentGatewayDetails_name_key" ON "FinancialPaymentGatewayDetails"("name");

-- CreateIndex
CREATE UNIQUE INDEX "BusinessPaymentGatewayDetails_businessId_paymentGatewayId_key" ON "BusinessPaymentGatewayDetails"("businessId", "paymentGatewayId");

-- CreateIndex
CREATE UNIQUE INDEX "BusinessDigitalWalletDetails_businessId_walletId_key" ON "BusinessDigitalWalletDetails"("businessId", "walletId");

-- CreateIndex
CREATE UNIQUE INDEX "BusinessProductBundle_businessId_key" ON "BusinessProductBundle"("businessId");

-- CreateIndex
CREATE UNIQUE INDEX "BusinessServiceIndustry_businessId_industryId_key" ON "BusinessServiceIndustry"("businessId", "industryId");

-- CreateIndex
CREATE UNIQUE INDEX "ServiceIndustry_description_name_isDefault_key" ON "ServiceIndustry"("description", "name", "isDefault");

-- CreateIndex
CREATE UNIQUE INDEX "ServiceSubCategory_Skills_skillId_subCategoryId_key" ON "ServiceSubCategory_Skills"("skillId", "subCategoryId");

-- CreateIndex
CREATE UNIQUE INDEX "ServiceSkills_name_businessId_key" ON "ServiceSkills"("name", "businessId");

-- AddForeignKey
ALTER TABLE "UserRole" ADD CONSTRAINT "UserRole_permissions_fkey" FOREIGN KEY ("permissions") REFERENCES "UserPermission"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AuthUser" ADD CONSTRAINT "AuthUser_roleId_fkey" FOREIGN KEY ("roleId") REFERENCES "UserRole"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AuthUser" ADD CONSTRAINT "AuthUser_businessId_fkey" FOREIGN KEY ("businessId") REFERENCES "ProductCredentials"("businessId") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProductBundle_Features" ADD CONSTRAINT "ProductBundle_Features_bundleId_fkey" FOREIGN KEY ("bundleId") REFERENCES "ProductBundle"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProductBundle_Discount" ADD CONSTRAINT "ProductBundle_Discount_bundleId_fkey" FOREIGN KEY ("bundleId") REFERENCES "ProductBundle"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProductBundle_Discount" ADD CONSTRAINT "ProductBundle_Discount_timeperiodId_fkey" FOREIGN KEY ("timeperiodId") REFERENCES "CalendarTimePeriod"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BusinessOwnerDetails" ADD CONSTRAINT "BusinessOwnerDetails_businessId_fkey" FOREIGN KEY ("businessId") REFERENCES "ProductCredentials"("businessId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BusinessOwnerDetails" ADD CONSTRAINT "BusinessOwnerDetails_productBundle_fkey" FOREIGN KEY ("productBundle") REFERENCES "ProductBundle"("bundleType") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BusinessDetails" ADD CONSTRAINT "BusinessDetails_businessId_fkey" FOREIGN KEY ("businessId") REFERENCES "ProductCredentials"("businessId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "State" ADD CONSTRAINT "State_countryId_fkey" FOREIGN KEY ("countryId") REFERENCES "Country"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BusinessAddress" ADD CONSTRAINT "BusinessAddress_stateId_fkey" FOREIGN KEY ("stateId") REFERENCES "State"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BusinessBranchOffice" ADD CONSTRAINT "BusinessBranchOffice_addressId_fkey" FOREIGN KEY ("addressId") REFERENCES "BusinessAddress"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BusinessBranchOffice" ADD CONSTRAINT "BusinessBranchOffice_businessId_fkey" FOREIGN KEY ("businessId") REFERENCES "ProductCredentials"("businessId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BusinessMainOffice" ADD CONSTRAINT "BusinessMainOffice_addressId_fkey" FOREIGN KEY ("addressId") REFERENCES "BusinessAddress"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BusinessMainOffice" ADD CONSTRAINT "BusinessMainOffice_businessId_fkey" FOREIGN KEY ("businessId") REFERENCES "ProductCredentials"("businessId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CalendarWorkshift" ADD CONSTRAINT "CalendarWorkshift_businessId_fkey" FOREIGN KEY ("businessId") REFERENCES "ProductCredentials"("businessId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CalendarWorkshift" ADD CONSTRAINT "CalendarWorkshift_shiftId_fkey" FOREIGN KEY ("shiftId") REFERENCES "CalendarTimePeriod"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CalendarBreakTime" ADD CONSTRAINT "CalendarBreakTime_workshiftId_fkey" FOREIGN KEY ("workshiftId") REFERENCES "CalendarWorkshift"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CalendarBreakTime" ADD CONSTRAINT "CalendarBreakTime_breakId_fkey" FOREIGN KEY ("breakId") REFERENCES "CalendarTimePeriod"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CalendarHoliday" ADD CONSTRAINT "CalendarHoliday_locationId_fkey" FOREIGN KEY ("locationId") REFERENCES "State"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BusinessHoliday" ADD CONSTRAINT "BusinessHoliday_businessId_fkey" FOREIGN KEY ("businessId") REFERENCES "ProductCredentials"("businessId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BusinessHoliday" ADD CONSTRAINT "BusinessHoliday_holidayId_fkey" FOREIGN KEY ("holidayId") REFERENCES "CalendarHoliday"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EmployeeProfile" ADD CONSTRAINT "EmployeeProfile_businessId_fkey" FOREIGN KEY ("businessId") REFERENCES "ProductCredentials"("businessId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CalendarLeaves" ADD CONSTRAINT "CalendarLeaves_businessId_fkey" FOREIGN KEY ("businessId") REFERENCES "ProductCredentials"("businessId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CalendarLeaves" ADD CONSTRAINT "CalendarLeaves_profileId_fkey" FOREIGN KEY ("profileId") REFERENCES "EmployeeProfile"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BusinessBankDetails" ADD CONSTRAINT "BusinessBankDetails_businessId_fkey" FOREIGN KEY ("businessId") REFERENCES "ProductCredentials"("businessId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BusinessBankDetails" ADD CONSTRAINT "BusinessBankDetails_bankId_fkey" FOREIGN KEY ("bankId") REFERENCES "FinancialBankDetails"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BusinessAccountingDetails" ADD CONSTRAINT "BusinessAccountingDetails_businessId_fkey" FOREIGN KEY ("businessId") REFERENCES "ProductCredentials"("businessId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BusinessAccountingDetails" ADD CONSTRAINT "BusinessAccountingDetails_accountingId_fkey" FOREIGN KEY ("accountingId") REFERENCES "FinancialAccountingDetails"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BusinessPaymentGatewayDetails" ADD CONSTRAINT "BusinessPaymentGatewayDetails_businessId_fkey" FOREIGN KEY ("businessId") REFERENCES "ProductCredentials"("businessId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BusinessPaymentGatewayDetails" ADD CONSTRAINT "BusinessPaymentGatewayDetails_paymentGatewayId_fkey" FOREIGN KEY ("paymentGatewayId") REFERENCES "FinancialPaymentGatewayDetails"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BusinessDigitalWalletDetails" ADD CONSTRAINT "BusinessDigitalWalletDetails_businessId_fkey" FOREIGN KEY ("businessId") REFERENCES "ProductCredentials"("businessId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BusinessDigitalWalletDetails" ADD CONSTRAINT "BusinessDigitalWalletDetails_walletId_fkey" FOREIGN KEY ("walletId") REFERENCES "FinancialDigitalWalletDetails"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BusinessProductBundle" ADD CONSTRAINT "BusinessProductBundle_businessId_fkey" FOREIGN KEY ("businessId") REFERENCES "ProductCredentials"("businessId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BusinessServiceIndustry" ADD CONSTRAINT "BusinessServiceIndustry_businessId_fkey" FOREIGN KEY ("businessId") REFERENCES "ProductCredentials"("businessId") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BusinessServiceIndustry" ADD CONSTRAINT "BusinessServiceIndustry_industryId_fkey" FOREIGN KEY ("industryId") REFERENCES "ServiceIndustry"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ServiceCategory" ADD CONSTRAINT "ServiceCategory_industryId_fkey" FOREIGN KEY ("industryId") REFERENCES "BusinessServiceIndustry"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ServiceSubCategory" ADD CONSTRAINT "ServiceSubCategory_categoryId_fkey" FOREIGN KEY ("categoryId") REFERENCES "ServiceCategory"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ServiceSubCategory_Skills" ADD CONSTRAINT "ServiceSubCategory_Skills_skillId_fkey" FOREIGN KEY ("skillId") REFERENCES "ServiceSkills"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ServiceSubCategory_Skills" ADD CONSTRAINT "ServiceSubCategory_Skills_subCategoryId_fkey" FOREIGN KEY ("subCategoryId") REFERENCES "ServiceSubCategory"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ServiceSkills" ADD CONSTRAINT "ServiceSkills_businessId_fkey" FOREIGN KEY ("businessId") REFERENCES "ProductCredentials"("businessId") ON DELETE RESTRICT ON UPDATE CASCADE;

-- Add the unique constraint
CREATE UNIQUE INDEX "unique_businessId_null_per_industryId"
ON "BusinessServiceIndustry" ("industryId", "businessId")
WHERE "businessId" IS NULL;
