import {
  BUSINESS_OWNER_DETAILS,
  BUSINESS_PRODUCT_BUNDLE,
  CALENDAR_TIMEPERIOD,
  PRODUCT_BUNDLE,
  PRODUCT_BUNDLE_DISCOUNT,
  PRODUCT_BUNDLE_FEATURES,
} from '@/constants/db-tables.constant';
import { BusinessProductBundleDto, CreateProductBundleDto, ProductBundleDiscountDto, UpdateProductBundleFeaturesDto } from '@/dtos/productBundle.dto';
import { EUserRole } from '@/enums/common.enum';
import { HttpException } from '@/exceptions/httpException';
import { IBundleDiscounts, IProductBundleResponse } from '@/interfaces/productBundle.interface';
import { DBService } from '@/services/db.service';
import { UserInfoService } from '@/services/userInfo.service';
import {
  BusinessOwnerDetails,
  BusinessProductBundle,
  CalendarTimePeriod,
  ProductBundle,
  ProductBundle_Discount,
  ProductBundle_Features,
} from '@prisma/client';
import { NextFunction, Request, Response } from 'express';
import Container from 'typedi';

export class ProductBundleController {
  private dbService = Container.get(DBService);

  /** business owner flow */
  public getBusinessProductBundleDetails = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const businessId: number = UserInfoService.getUser().businessId;
      const productBundles: ProductBundle[] = await this.dbService
        .findAll<ProductBundle>(PRODUCT_BUNDLE.name)
        .then((productBundles: ProductBundle[]) => productBundles);
      const selectedProductBundle: BusinessProductBundle = await this.dbService
        .findFirst<BusinessProductBundle>(BUSINESS_PRODUCT_BUNDLE.name, { businessId })
        .then((bundle: BusinessProductBundle) => bundle);
      res.status(200).json({ productBundles, selectedProductBundle });
    } catch (error) {
      next(error);
    }
  };

  // public getBusinessProductBundleDetails = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  //   try {
  //     const businessId: number = UserInfoService.getUser().businessId;
  //     const businessProductBundleDetails: BusinessProductBundle = await this.dbService.findFirst(BUSINESS_PRODUCT_BUNDLE.name, { businessId });
  //     res.status(200).json({ businessProductBundleDetails });
  //   } catch (error) {
  //     next(error);
  //   }
  // };

  public postBusinessProductBundle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const payload: BusinessProductBundleDto = req.body;
      const businessId: number = UserInfoService.getUser().businessId;
      const isValidBundleId: boolean = await this.dbService
        .findById<ProductBundle>(PRODUCT_BUNDLE.name, payload.bundleId)
        .then((productBundle: ProductBundle): boolean => (productBundle ? true : false));
      if (!isValidBundleId) throw new HttpException(409, 'invalid product bundle id');
      // await this.dbService.update<BusinessOwnerDetails>(BUSINESS_OWNER_DETAILS.name, { businessId }, { productBundle: payload.bundleId });
      await this.dbService.create<BusinessProductBundle>(
        BUSINESS_PRODUCT_BUNDLE.name,
        { businessId, productBundle: payload.bundleId, managerLicensesNo: payload.managerLicenseNo, tradieLicensesNo: payload.tradieLicenseNo },
        BUSINESS_PRODUCT_BUNDLE.uniqueAttributes,
      );
      res.status(201).json({ message: 'business product bundle details posted successfully' });
    } catch (error) {
      next(error);
    }
  };

  /** super admin flow */
  public getProductBundleDetails = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const bundleDetails: ProductBundle[] = await this.dbService.findAll<ProductBundle>(PRODUCT_BUNDLE.name);
      const bundleIds: number[] = bundleDetails.map((bundle: ProductBundle): number => bundle.id);
      const bundleFeatures: ProductBundle_Features[] = await this.dbService.findAll(PRODUCT_BUNDLE_FEATURES.name);
      const productBundleDiscounts: IBundleDiscounts = {};
      await this.dbService.findAll(PRODUCT_BUNDLE_DISCOUNT.name).then((bundleDiscounts: ProductBundle_Discount[]) => {
        bundleIds.forEach((bundleId: number) => {
          productBundleDiscounts[bundleId] = bundleDiscounts.filter((bundleDiscount: ProductBundle_Discount) => bundleDiscount.bundleId === bundleId);
        });
      });
      const response: IProductBundleResponse = { bundleDetails, bundleFeatures, productBundleDiscounts };
      if (UserInfoService.getUser().role === EUserRole.BusinessOwner) {
        const businessId: number = UserInfoService.getUser().businessId;
        // const selectedProductBundleId: number = await this.dbService
        //   .findFirst<BusinessOwnerDetails>(BUSINESS_OWNER_DETAILS.name, { businessId })
        //   .then((businessOwner: BusinessOwnerDetails) => businessOwner?.productBundle);
        // const licenseCount: BusinessProductBundle = await this.dbService.findFirst(BUSINESS_PRODUCT_BUNDLE.name, { businessId });
        // response = { ...response, selectedProductBundleId, licenseCount };
      }

      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  };

  public createProductBundle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const productBundleDetails: CreateProductBundleDto = req.body;
      const productBundleObject: ProductBundle = {
        ...productBundleDetails,
        tradieLicenseCost: null,
        managerLicenseCost: null,
        annualDiscount: null,
        validity: null,
      } as ProductBundle;
      const createdProductBundle: ProductBundle = await this.dbService
        .create<ProductBundle>(PRODUCT_BUNDLE.name, productBundleObject, PRODUCT_BUNDLE.uniqueAttributes)
        .then((productBundle: ProductBundle) => productBundle);

      res.status(201).json({ createdProductBundle });
    } catch (error) {
      next(error);
    }
  };

  public updateProductBundle = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const productBundleDetails: CreateProductBundleDto = req.body;
      const bundleId = Number(req.params.id);
      const updatedProductBundle: ProductBundle = await this.dbService
        .updateById<ProductBundle>(PRODUCT_BUNDLE.name, bundleId, productBundleDetails)
        .then((productBundle: ProductBundle) => productBundle);

      res.status(201).json({ updatedProductBundle });
    } catch (error) {
      next(error);
    }
  };

  public updateProductBundleFeatures = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const productBundleFeatures: UpdateProductBundleFeaturesDto = req.body;
      const bundleId = Number(req.params.id);
      const existingProductBundle: ProductBundle = await this.dbService
        .findById<ProductBundle>(PRODUCT_BUNDLE.name, bundleId)
        .then((productBundle: ProductBundle) => productBundle);
      if (existingProductBundle) {
        const existingProductBundleFeatures: ProductBundle_Features = await this.dbService
          .findByAttribute<ProductBundle_Features>(PRODUCT_BUNDLE_FEATURES.name, { bundleId })
          .then((bundle: ProductBundle_Features[]) => bundle[0]);
        if (existingProductBundleFeatures) {
          await this.dbService.update<ProductBundle_Features>(PRODUCT_BUNDLE_FEATURES.name, { bundleId }, productBundleFeatures);
        } else {
          await this.dbService.create<ProductBundle_Features>(
            PRODUCT_BUNDLE_FEATURES.name,
            { ...productBundleFeatures, bundleId },
            PRODUCT_BUNDLE_FEATURES.uniqueAttributes,
          );
        }
      } else {
        throw new HttpException(409, 'invalid product bundle id');
      }
      res.status(201).json({ message: 'product bundle features updated succesfully' });
    } catch (error) {
      next(error);
    }
  };

  public createProductBundleDiscount = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const bundleId = Number(req.params.id);
      const bundleDiscountPayload: ProductBundleDiscountDto = req.body;
      const timeperiodId: number = await this.getTimePeriod(bundleDiscountPayload.startTime, bundleDiscountPayload.endTime);
      const bundleDiscountObject: ProductBundle_Discount = {
        name: bundleDiscountPayload.name,
        bundleId,
        timeperiodId,
        discount: bundleDiscountPayload.discount,
      };
      const createdBundleDiscount: ProductBundle_Discount = await this.dbService.create<ProductBundle_Discount>(
        PRODUCT_BUNDLE_DISCOUNT.name,
        bundleDiscountObject,
        PRODUCT_BUNDLE_DISCOUNT.uniqueAttributes,
      );
      res.status(201).json({ message: 'bundle discount created succesfully', createdBundleDiscount });
    } catch (error) {
      next(error);
    }
  };

  private getTimePeriod = async (startTime: string, endTime: string): Promise<number> => {
    const period: CalendarTimePeriod | undefined = await this.dbService
      .findByAttribute<CalendarTimePeriod>(CALENDAR_TIMEPERIOD.name, { startTime: startTime, endTime: endTime })
      .then((timePeriod: CalendarTimePeriod[]) => (timePeriod ? timePeriod[0] : undefined));
    if (!period) {
      const createdTimePeriod: CalendarTimePeriod = await this.dbService
        .create<CalendarTimePeriod>(CALENDAR_TIMEPERIOD.name, { startTime, endTime }, CALENDAR_TIMEPERIOD.uniqueAttributes)
        .then((calendarTimePeriod: CalendarTimePeriod) => calendarTimePeriod);
      return createdTimePeriod.id;
    } else {
      return period.id;
    }
  };
}
