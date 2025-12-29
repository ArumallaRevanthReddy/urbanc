import { Router } from 'express';
import { Routes } from '@interfaces/routes.interface';
import { ValidationMiddleware } from '@middlewares/validation.middleware';
import { validateTokenMiddleware } from '@/middlewares/validateToken.middleware';
import { ProductBundleController } from '@/controllers/productBundle.controller';
import { BusinessProductBundleDto, CreateProductBundleDto, ProductBundleDiscountDto, UpdateProductBundleFeaturesDto } from '@/dtos/productBundle.dto';
import { validateRoleMiddleware } from '@/middlewares/validateRole.middleware';
import { EUserRole } from '@/enums/common.enum';

export class ProductBundleRoute implements Routes {
  public path = '/';
  public router: Router = Router();
  public productBundle: ProductBundleController = new ProductBundleController();

  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes() {
    // business owner flow
    this.router.get(
      `${this.path}get-business-product-bundle-details`,
      validateTokenMiddleware,
      validateRoleMiddleware([EUserRole.BusinessOwner]),
      this.productBundle.getBusinessProductBundleDetails,
    );

    this.router.post(
      `${this.path}post-business-product-bundle`,
      ValidationMiddleware(BusinessProductBundleDto),
      validateTokenMiddleware,
      validateRoleMiddleware([EUserRole.BusinessOwner]),
      this.productBundle.postBusinessProductBundle,
    );

    // super admin flow
    this.router.post(
      `${this.path}create-product-bundle`,
      ValidationMiddleware(CreateProductBundleDto),
      validateTokenMiddleware,
      validateRoleMiddleware([EUserRole.SuperAdmin]),
      this.productBundle.createProductBundle,
    );

    this.router.put(
      `${this.path}update-product-bundle/:id(\\d+)`,
      ValidationMiddleware(CreateProductBundleDto),
      validateTokenMiddleware,
      validateRoleMiddleware([EUserRole.SuperAdmin]),
      this.productBundle.updateProductBundle,
    );

    this.router.put(
      `${this.path}update-product-bundle-features/:id(\\d+)`,
      ValidationMiddleware(UpdateProductBundleFeaturesDto),
      validateTokenMiddleware,
      validateRoleMiddleware([EUserRole.SuperAdmin]),
      this.productBundle.updateProductBundleFeatures,
    );

    this.router.post(
      `${this.path}create-product-bundle-discount/:id(\\d+)`,
      ValidationMiddleware(ProductBundleDiscountDto),
      validateRoleMiddleware([EUserRole.SuperAdmin]),
      this.productBundle.createProductBundleDiscount,
    );
  }
}
