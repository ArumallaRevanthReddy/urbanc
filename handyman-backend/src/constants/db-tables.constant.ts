// export const PERMISSION = { name: 'permission', uniqueAttributes: [] };
// export const ROLE: { name: 'role', uniqueAttributes: [] };

export const PRODUCT_BUNDLE = { name: 'productBundle', uniqueAttributes: ['bundleType'] };
export const PRODUCT_BUNDLE_FEATURES = { name: 'productBundle_Features', uniqueAttributes: ['bundleId'] };
export const PRODUCT_BUNDLE_DISCOUNT = { name: 'productBundle_Discount', uniqueAttributes: ['bundleId', 'name'] };
export const BUSINESS_PRODUCT_BUNDLE = { name: 'businessProductBundle', uniqueAttributes: ['businessId'] };
export const COUNTRY = { name: 'country', uniqueAttributes: ['name'] };
export const STATE = { name: 'state', uniqueAttributes: ['name', 'countryId'] };

export const BUSINESS_OWNER_DETAILS = { name: 'businessOwnerDetails', uniqueAttributes: ['businessId'] };
export const BUSINESS_DETAILS = { name: 'businessDetails', uniqueAttributes: ['businessId'] };
export const BUSINESS_ADDRESS = { name: 'businessAddress', uniqueAttributes: ['address', 'stateId'] };
export const BUSINESS_BRANCH_OFFICE = { name: 'businessBranchOffice', uniqueAttributes: ['businessId', 'addressId'] };
export const BUSINESS_MAIN_OFFICE = { name: 'businessMainOffice', uniqueAttributes: ['businessId'] };

export const AUTHUSER = { name: 'authUser', uniqueAttributes: ['email'] };
export const AUTH_BUSINESS_OWNER = { name: 'authBusinessOwner', uniqueAttributes: ['businessId'] };
export const PRODUCT_CREDENTIALS = { name: 'productCredentials', uniqueAttributes: ['email', 'licenseKey'] };
export const CALENDAR_WORKSHIFT = { name: 'calendarWorkshift', uniqueAttributes: ['workshiftName', 'businessId'] };
export const CALENDAR_TIMEPERIOD = { name: 'calendarTimePeriod', uniqueAttributes: ['startTime', 'endTime'] };
export const CALENDAR_BREAKTIME = { name: 'calendarBreakTime', uniqueAttributes: ['workshiftId', 'breakId'] };

export const CALENDAR_HOLIDAY = { name: 'calendarHoliday', uniqueAttributes: ['holidayName', 'holidayDate', 'locationId'] };
export const BUSINESS_HOLIDAY = { name: 'businessHoliday', uniqueAttributes: ['businessId', 'holidayId'] };

export const CALENDAR_LEAVES = { name: 'calendarLeaves', uniqueAttributes: ['businessId', 'roleId', 'year'] };
export const EMPLOYEE_PROFILE = { name: 'employeeProfile', uniqueAttributes: ['name', 'businessId'] };

// Financial
export const FINANCIAL_BANK_DETAILS = { name: 'financialBankDetails', uniqueAttributes: ['accountNo'] };
export const BUSINESS_BANK_DETAILS = { name: 'businessBankDetails', uniqueAttributes: ['businessId', 'bankId'] };

// Industry
// export const SERVICE_INDUSTRY = { name: 'serviceIndustry', uniqueAttributes: ['businessId', 'name'] };
// export const SERVICE_CATEGORY = { name: 'serviceCategory', uniqueAttributes: ['industryId', 'name'] };
// export const SERVICE_SUBCATEGORY = { name: 'serviceSubCategory', uniqueAttributes: ['categoryId', 'name'] };
// export const SERVICE_SKILLS = { name: 'serviceSkills', uniqueAttributes: ['businessId', 'name'] };
// export const SERVICE_SUBCATEGORY_SKILLs = { name: 'serviceSubCategory_Skills', uniqueAttributes: ['skillId', 'subCategoryId'] };

export const SERVICE_INDUSTRY = { name: 'serviceIndustry', uniqueAttributes: ['description', 'name', 'isDefault'] };
export const BUSINESS_SERVICE_INDUSTRY = { name: 'businessServiceIndustry', uniqueAttributes: ['businesssId', 'industryId'] };
export const SERVICE_CATEGORY = { name: 'serviceCategory', uniqueAttributes: ['industryId', 'name'] };
export const SERVICE_SUBCATEGORY = { name: 'serviceSubCategory', uniqueAttributes: ['categoryId', 'name'] };
export const SERVICE_SKILLS = { name: 'serviceSkills', uniqueAttributes: ['businessId', 'name'] };
export const SERVICE_SUBCATEGORY_SKILLS = { name: 'serviceSubCategory_Skills', uniqueAttributes: ['skillId', 'subCategoryId'] };
export const BUSINESS_SERVICE_PRICE = { name: 'businessServicePrice', uniqueAttributes: ['skillId', 'businessId'] };
