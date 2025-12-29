import { BusinessInformationController } from '@/controllers/businessInformation.controller';
import { BusinessAddressDto, BusinessDetailsDto, BusinessOwnerDto } from '@/dtos/businessInformation.dto';
import { EUserRole } from '@/enums/common.enum';
import { Routes } from '@/interfaces/routes.interface';
import { validateRoleMiddleware } from '@/middlewares/validateRole.middleware';
import { validateTokenMiddleware } from '@/middlewares/validateToken.middleware';
import { ValidationMiddleware } from '@/middlewares/validation.middleware';
import { Router } from 'express';

export class BusinessInformationRoute implements Routes {
  public path = '/';
  public router = Router();
  public businessInfo = new BusinessInformationController();

  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes() {
    // this.router.get(
    //   `${this.path}get-business-product-bundle-details`,
    //   validateTokenMiddleware,
    //   validateRoleMiddleware([EUserRole.BusinessOwner]),
    //   this.businessInfo.getBusinessProductBundleDetails,
    // );
    this.router.get(
      `${this.path}get-location-details`,
      validateTokenMiddleware,
      validateRoleMiddleware([EUserRole.BusinessOwner]),
      this.businessInfo.getLocationDetails,
    );
    this.router.get(
      `${this.path}business-information`,
      validateTokenMiddleware,
      validateRoleMiddleware([EUserRole.BusinessOwner]),
      this.businessInfo.getBusinessInfoDetails,
    );

    this.router.post(
      `${this.path}business-owner-details`,
      ValidationMiddleware(BusinessOwnerDto),
      validateTokenMiddleware,
      validateRoleMiddleware([EUserRole.BusinessOwner]),
      this.businessInfo.postBusinessOwner,
    );
    this.router.put(
      `${this.path}business-owner-details`,
      ValidationMiddleware(BusinessOwnerDto),
      validateTokenMiddleware,
      validateRoleMiddleware([EUserRole.BusinessOwner]),
      this.businessInfo.updateBusinessOwner,
    );

    this.router.post(
      `${this.path}business-details`,
      ValidationMiddleware(BusinessDetailsDto),
      validateTokenMiddleware,
      validateRoleMiddleware([EUserRole.BusinessOwner]),
      this.businessInfo.postBusinessDetails,
    );
    this.router.put(
      `${this.path}business-details`,
      ValidationMiddleware(BusinessDetailsDto),
      validateTokenMiddleware,
      validateRoleMiddleware([EUserRole.BusinessOwner]),
      this.businessInfo.updateBusinessDetails,
    );

    this.router.post(
      `${this.path}business-address`,
      ValidationMiddleware(BusinessAddressDto),
      validateRoleMiddleware([EUserRole.BusinessOwner]),
      this.businessInfo.postBusinessAddress,
    );
    this.router.put(
      `${this.path}business-address`,
      ValidationMiddleware(BusinessAddressDto),
      validateRoleMiddleware([EUserRole.BusinessOwner]),
      this.businessInfo.updateBusinessAddress,
    );
  }
}
