export interface IBusinessOwnerPayload {
  email: string;
  name: string;
  phone: string;
  productBundle: number;
}

export interface IBusinessDetailsPayload {
  businessName: string;
  businessType: string;
  phone: string;
  email: string;
  ABN: number;
  TFN: number;
}

import { BusinessAddress, BusinessDetails, BusinessOwnerDetails } from '@prisma/client';

export interface IBusinessInfoResponse {
  businessOwnerDetails: BusinessOwnerDetails;
  selectedProductBundle: string;
  businessDetails: BusinessDetails;
  mainOfficeAddress: BusinessAddress;
  branchOfficeAddresses: BusinessAddress[];
}
