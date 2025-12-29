interface IBusinessProductBundle {
  tradieLicensesNo: number;
  managerLicensesNo: number;
  subscriptionStartDate: string;
  isYearly: boolean;
}

import { BusinessProductBundle, ProductBundle, ProductBundle_Discount, ProductBundle_Features } from '@prisma/client';

export interface IBundleDiscounts {
  [id: number]: ProductBundle_Discount[];
}

export interface IProductBundleResponse {
  bundleDetails: ProductBundle[];
  bundleFeatures: ProductBundle_Features[];
  productBundleDiscounts: IBundleDiscounts;
  selectedProductBundleId?: number;
  licenseCount?: BusinessProductBundle;
}
