import {
  BUSINESS_ADDRESS,
  BUSINESS_BRANCH_OFFICE,
  BUSINESS_DETAILS,
  BUSINESS_MAIN_OFFICE,
  BUSINESS_OWNER_DETAILS,
  BUSINESS_PRODUCT_BUNDLE,
  COUNTRY,
  PRODUCT_BUNDLE,
  STATE,
} from '@/constants/db-tables.constant';
import { BusinessAddressDto, BusinessDetailsDto, BusinessOwnerDto } from '@/dtos/businessInformation.dto';
import { HttpException } from '@/exceptions/httpException';
import { IBusinessDetailsPayload, IBusinessInfoResponse, IBusinessOwnerPayload } from '@/interfaces/businessInformation.interface';
import { DBService } from '@/services/db.service';
import { UserInfoService } from '@/services/userInfo.service';
import {
  BusinessAddress,
  BusinessBranchOffice,
  BusinessDetails,
  BusinessMainOffice,
  BusinessOwnerDetails,
  BusinessProductBundle,
  Country,
  ProductBundle,
  State,
} from '@prisma/client';
import { NextFunction, Request, Response } from 'express';
import Container from 'typedi';

export class BusinessInformationController {
  private dbService = Container.get(DBService);

  public getBusinessProductBundleDetails = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const businessId: number = UserInfoService.getUser().businessId;
      const productBundles: ProductBundle[] = await this.dbService
        .findAll<ProductBundle>(PRODUCT_BUNDLE.name)
        .then((productBundles: ProductBundle[]) => productBundles);
      const selectedProductBundle: number = await this.dbService
        .findFirst<BusinessProductBundle>(BUSINESS_PRODUCT_BUNDLE.name, { businessId })
        .then((bundle: BusinessProductBundle): number => bundle?.productBundle);
      res.status(200).json({ productBundles, selectedProductBundle });
    } catch (error) {
      next(error);
    }
  };

  public getLocationDetails = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const countries: Country[] = await this.dbService.findAll<Country>(COUNTRY.name).then((countries: Country[]) => countries);
      const states: State[] = await this.dbService.findAll<State>(STATE.name).then((states: State[]) => states);
      res.status(200).json({ countries, states });
    } catch (error) {
      next(error);
    }
  };

  public getBusinessInfoDetails = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const businessId: number = UserInfoService.getUser().businessId;
      let response!: IBusinessInfoResponse;

      const businessDetails: BusinessDetails = await this.dbService
        .findByAttribute<BusinessDetails>(BUSINESS_DETAILS.name, { businessId })
        .then((businessOwners: BusinessDetails[]) => businessOwners[0]);
      const businessOwnerDetails: BusinessOwnerDetails = await this.dbService
        .findFirst<BusinessOwnerDetails>(BUSINESS_OWNER_DETAILS.name, { businessId })
        .then((businessOwner: BusinessOwnerDetails) => businessOwner);
      const businessProductBundleDetails: BusinessProductBundle = await this.dbService.findFirst(BUSINESS_PRODUCT_BUNDLE.name, { businessId });
      if (businessOwnerDetails && businessOwnerDetails !== null) {
        const selectedProductBundle: string = await this.dbService
          .findById<ProductBundle>(PRODUCT_BUNDLE.name, businessProductBundleDetails.productBundle)
          .then((productBundle: ProductBundle) => productBundle?.bundleType);
        response = { ...response, businessOwnerDetails, selectedProductBundle };
      }

      response = { ...response, businessDetails };
      // if (businessDetails) {
      const branchAddresses: BusinessAddress[] = [];
      const businessBranchOfficeIds: number[] = await this.dbService
        .findByAttribute<BusinessBranchOffice>(BUSINESS_BRANCH_OFFICE.name, { businessId })
        .then((branches: BusinessBranchOffice[]) => branches.map(branch => branch.addressId));

      const mainOfficeId: number = await this.dbService
        .findByAttribute<BusinessMainOffice>(BUSINESS_MAIN_OFFICE.name, { businessId })
        .then((offices: BusinessMainOffice[]) => offices[0]?.addressId);

      if (mainOfficeId && mainOfficeId !== null) {
        const mainOfficeAddress: BusinessAddress = await this.dbService
          .findById(BUSINESS_ADDRESS.name, mainOfficeId)
          .then((address: BusinessAddress) => address);
        response = { ...response, mainOfficeAddress };
      }

      for (let i = 0; i < businessBranchOfficeIds.length; i++) {
        const branchAddress: BusinessAddress = await this.dbService
          .findById(BUSINESS_ADDRESS.name, businessBranchOfficeIds[i])
          .then((address: BusinessAddress) => address);
        branchAddresses.push(branchAddress);
      }
      response = { ...response, branchOfficeAddresses: branchAddresses };
      // }

      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  };

  /**public postBusinessOwner = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const businessId: number = UserInfoService.getUser().businessId;
      const businessOwnerPayload: IBusinessOwnerPayload = req.body;
      const businessOwnerDetails: BusinessOwnerDetails = await this.dbService
        .findByAttribute<BusinessOwnerDetails>(BUSINESS_OWNER_DETAILS.name, { businessId })
        .then((businessOwnerDetails: BusinessOwnerDetails[]) => businessOwnerDetails[0]);
      if (businessOwnerDetails) {
        await this.dbService.update<BusinessOwnerDetails>(BUSINESS_OWNER_DETAILS.name, { businessId }, businessOwnerPayload);
        res.status(201).json({ message: 'Business Owner Details updated succesfully' });
      } else {
        const businessOwnerObject: BusinessOwnerDetails = { ...businessOwnerPayload, businessId };
        await this.dbService.create<BusinessOwnerDetails>(BUSINESS_OWNER_DETAILS.name, businessOwnerObject, BUSINESS_OWNER_DETAILS.uniqueAttributes);
        res.status(201).json({ message: 'Business Owner Details created succesfully' });
      }
    } catch (error) {
      next(error);
    }
  };

  public postBusinessDetails = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const businessId: number = UserInfoService.getUser().businessId;
      const businessDetailsPayload: IBusinessDetailsPayload = req.body;
      const businessDetails: BusinessDetails = await this.dbService
        .findByAttribute<BusinessDetails>(BUSINESS_DETAILS.name, { businessId })
        .then((businessDetails: BusinessDetails[]) => businessDetails[0]);
      if (businessDetails) {
        await this.dbService.update<BusinessDetails>(BUSINESS_DETAILS.name, { businessId }, businessDetailsPayload);
        res.status(201).json({ message: 'Business Details updated succesfully' });
      } else {
        const businessDetailsObject: BusinessDetails = { ...businessDetailsPayload, businessId };
        await this.dbService.create<BusinessDetails>(BUSINESS_DETAILS.name, businessDetailsObject, BUSINESS_DETAILS.uniqueAttributes);
        res.status(201).json({ message: 'Business Details created succesfully' });
      }
    } catch (error) {
      next(error);
    }
  };*/

  public postBusinessOwner = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const businessId: number = UserInfoService.getUser().businessId;
      const businessOwnerPayload: BusinessOwnerDto = req.body;
      const businessOwnerObject: BusinessOwnerDetails = { ...businessOwnerPayload, businessId };
      await this.dbService.create<BusinessOwnerDetails>(BUSINESS_OWNER_DETAILS.name, businessOwnerObject, BUSINESS_OWNER_DETAILS.uniqueAttributes);

      res.status(201).json({ message: 'Business Owner Details created succesfully' });
    } catch (error) {
      next(error);
    }
  };

  public updateBusinessOwner = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const businessId: number = UserInfoService.getUser().businessId;
      const businessOwnerPayload: BusinessOwnerDto = req.body;
      await this.dbService.update<BusinessOwnerDetails>(BUSINESS_OWNER_DETAILS.name, { businessId }, businessOwnerPayload);
      res.status(201).json({ message: 'Business Owner Details updated succesfully' });
    } catch (error) {
      next(error);
    }
  };

  public postBusinessDetails = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const businessId: number = UserInfoService.getUser().businessId;
      const businessDetailsPayload: BusinessDetailsDto = req.body;
      const businessDetailsObject: BusinessDetails = { ...businessDetailsPayload, businessId };
      await this.dbService.create<BusinessDetails>(BUSINESS_DETAILS.name, businessDetailsObject, BUSINESS_DETAILS.uniqueAttributes);
      res.status(201).json({ message: 'Business Details created succesfully' });
    } catch (error) {
      next(error);
    }
  };

  public updateBusinessDetails = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const businessId: number = UserInfoService.getUser().businessId;
      const businessDetailsPayload: BusinessDetailsDto = req.body;
      await this.dbService.update<BusinessDetails>(BUSINESS_DETAILS.name, { businessId }, businessDetailsPayload);
      res.status(201).json({ message: 'Business Details updated succesfully' });
    } catch (error) {
      next(error);
    }
  };

  public postBusinessAddress = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const businessAddressPayload: BusinessAddressDto = req.body;
      const addressIds: number[] = [];
      const userDetails = UserInfoService.getUser();
      if (userDetails.businessId !== null) {
        const mainOfficeId: number = await this.getAddressId(businessAddressPayload.mainOffice);
        const existingMainOffice: BusinessMainOffice = await this.dbService
          .findByAttribute<BusinessMainOffice>(BUSINESS_MAIN_OFFICE.name, {
            businessId: userDetails.businessId,
          })
          .then((records: BusinessMainOffice[]) => records[0]);
        if (!existingMainOffice) {
          await this.dbService.create<BusinessMainOffice>(
            BUSINESS_MAIN_OFFICE.name,
            {
              addressId: mainOfficeId,
              businessId: userDetails.businessId,
            },
            BUSINESS_MAIN_OFFICE.uniqueAttributes,
          );
        }
        for (let i = 0; i < businessAddressPayload.branchOffices.length; i++) {
          const branchOfficeId = await this.getAddressId(businessAddressPayload.branchOffices[i]);
          addressIds.push(branchOfficeId);
        }
        for (const addressId of addressIds) {
          const existingRecord: BusinessBranchOffice = await this.dbService
            .findByAttribute<BusinessBranchOffice>(BUSINESS_BRANCH_OFFICE.name, { businessId: userDetails.businessId })
            .then((records: BusinessBranchOffice[]) => records[0]);
          if (!existingRecord) {
            await this.dbService.create(
              BUSINESS_BRANCH_OFFICE.name,
              { businessId: userDetails.businessId, addressId, isdeleted: false },
              BUSINESS_BRANCH_OFFICE.uniqueAttributes,
            );
            res.status(200).json({ message: 'Business address create successfully' });
          }
        }
      } else {
        throw new HttpException(409, 'Invalid userDetails or businessId is null');
      }
    } catch (error) {
      next(error);
    }
  };

  public updateBusinessAddress = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const businessAddressPayload: BusinessAddressDto = req.body;
      const addressIds: number[] = [];
      const userDetails = UserInfoService.getUser();
      if (userDetails.businessId !== null) {
        const mainOfficeId: number = await this.getAddressId(businessAddressPayload.mainOffice);
        const existingMainOffice: BusinessMainOffice = await this.dbService
          .findByAttribute<BusinessMainOffice>(BUSINESS_MAIN_OFFICE.name, { businessId: userDetails.businessId })
          .then((records: BusinessMainOffice[]) => records[0]);
        if (existingMainOffice) {
          await this.dbService.update<BusinessMainOffice>(
            BUSINESS_MAIN_OFFICE.name,
            { businessId: userDetails.businessId },
            { addressId: mainOfficeId },
          );
        }
        for (let i = 0; i < businessAddressPayload.branchOffices.length; i++) {
          const branchOfficeId = await this.getAddressId(businessAddressPayload.branchOffices[i]);
          addressIds.push(branchOfficeId);
        }
        for (const addressId of addressIds) {
          const existingRecord: BusinessBranchOffice = await this.dbService
            .findByAttribute<BusinessBranchOffice>(BUSINESS_BRANCH_OFFICE.name, { businessId: userDetails.businessId })
            .then((records: BusinessBranchOffice[]) => records[0]);

          if (existingRecord) {
            await this.dbService.update<BusinessBranchOffice>(
              BUSINESS_BRANCH_OFFICE.name,
              { businessId: userDetails.businessId },
              { addressId: addressId },
            );
          }
        }
        await this.softDeleteBranchOffices(userDetails.businessId, addressIds);
        res.status(200).json({ message: 'Business address updated successfully' });
      } else {
        throw new HttpException(409, 'Invalid userDetails or businessId is null');
      }
    } catch (error) {
      next(error);
    }
  };

  private async softDeleteBranchOffices(businessId: number, addressIds: number[]): Promise<void> {
    const existingRecords: BusinessBranchOffice[] = await this.dbService.findByAttribute<BusinessBranchOffice>(BUSINESS_BRANCH_OFFICE.name, {
      businessId: businessId,
    });
    for (const existingRecord of existingRecords) {
      if (!addressIds.includes(existingRecord.addressId)) {
        await this.dbService.update<BusinessBranchOffice>(
          BUSINESS_BRANCH_OFFICE.name,
          { businessId: businessId, addressId: existingRecord.addressId },
          { isdeleted: true },
        );
      }
    }
  }

  private getAddressId = async (addressData: { stateId: number; address: string }): Promise<number> => {
    try {
      const existingAddress: BusinessAddress[] = await this.dbService.findByAttribute<BusinessAddress>(BUSINESS_ADDRESS.name, {
        stateId: addressData.stateId,
        address: addressData.address,
      });
      if (!existingAddress || existingAddress.length === 0) {
        const createdAddress: BusinessAddress = await this.dbService.create<BusinessAddress>(
          BUSINESS_ADDRESS.name,
          {
            address: addressData.address,
            stateId: addressData.stateId,
          },
          BUSINESS_ADDRESS.uniqueAttributes,
        );
        const addressId = createdAddress.id;
        return addressId;
      }
      return existingAddress[0].id;
    } catch (error) {
      throw new HttpException(409, 'Error in getAddressId');
    }
  };
}
