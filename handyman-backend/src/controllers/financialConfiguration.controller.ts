import { BUSINESS_BANK_DETAILS, FINANCIAL_BANK_DETAILS } from '@/constants/db-tables.constant';
import { IBankDetailsPayload } from '@/interfaces/financialConfig.interface';
import { DBService } from '@/services/db.service';
import { UserInfoService } from '@/services/userInfo.service';
import { BusinessBankDetails, FinancialBankDetails } from '@prisma/client';
import { NextFunction, Request, Response } from 'express';
import Container from 'typedi';

export class FinancialConfigurationController {
  private dbService = Container.get(DBService);

  public postBankDetails = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const businessId: number = UserInfoService.getUser().businessId;
      const bankDetailsPayload: IBankDetailsPayload = req.body;
      let financialBankDetails: FinancialBankDetails = await this.dbService
        .findByAttribute<FinancialBankDetails>(FINANCIAL_BANK_DETAILS.name, { accountNo: bankDetailsPayload.accountNo })
        .then((bankDetails: FinancialBankDetails[]) => bankDetails[0]);
      if (!financialBankDetails) {
        const createdFinancialBankDetails: FinancialBankDetails = await this.dbService
          .create<FinancialBankDetails>(FINANCIAL_BANK_DETAILS.name, bankDetailsPayload, BUSINESS_BANK_DETAILS.uniqueAttributes)
          .then((bankDetails: FinancialBankDetails) => bankDetails);
        financialBankDetails = { ...createdFinancialBankDetails };
      }
      const businessBankDetails: BusinessBankDetails = await this.updateorCreateBusinessBankDetails(businessId, financialBankDetails.id, next).then(
        (bankDetails: BusinessBankDetails) => bankDetails,
      );

      res.status(201).json({
        message: 'bank details posted succesfully',
        data: { financialBankDetails, businessBankDetails },
      });
    } catch (error) {
      next(error);
    }
  };

  private async updateorCreateBusinessBankDetails(businessId: number, bankId: number, next: NextFunction): Promise<BusinessBankDetails> {
    try {
      const existingBusinessBankDetails: BusinessBankDetails = await this.dbService
        .findByAttribute<BusinessBankDetails>(BUSINESS_BANK_DETAILS.name, { businessId })
        .then((bankDetails: BusinessBankDetails[]) => bankDetails[0]);
      if (existingBusinessBankDetails) {
        if (existingBusinessBankDetails.bankId !== bankId) {
          const updatedBusinessBankDetails: BusinessBankDetails = await this.dbService
            .update<BusinessBankDetails>(BUSINESS_BANK_DETAILS.name, { businessId }, { bankId })
            .then((bankDetails: BusinessBankDetails[]) => bankDetails[0]);
          return updatedBusinessBankDetails;
        } else {
          return { businessId, bankId };
        }
      } else {
        const createdBusinessBankDetails: BusinessBankDetails = await this.dbService
          .create<BusinessBankDetails>(BUSINESS_BANK_DETAILS.name, { businessId, bankId }, BUSINESS_BANK_DETAILS.uniqueAttributes)
          .then((bankDetails: BusinessBankDetails) => bankDetails);
        return createdBusinessBankDetails;
      }
    } catch (error) {
      next(error);
    }
  }
}
