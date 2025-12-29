import { ServiceCategory, ServiceIndustry } from '@prisma/client';

export interface IServiceIndustryPayload {
  name: string;
  description: string;
}

export interface IServiceCategoryPayload extends IServiceIndustryPayload {
  industryId: number;
}

export interface IGetIndustryPageDetails {
  serviceIndustries: ServiceIndustry[];
  serviceCategories: {
    industryId: number;
    serviceCategories: ServiceCategory[];
  }[];
}
