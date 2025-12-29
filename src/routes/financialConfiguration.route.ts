import { Router } from 'express';
import { Routes } from '@interfaces/routes.interface';
import { ValidationMiddleware } from '@middlewares/validation.middleware';
import { validateTokenMiddleware } from '@/middlewares/validateToken.middleware';
import { FinancialConfigurationController } from '@/controllers/financialConfiguration.controller';
import { BankDetailsDto } from '@/dtos/financialConfiguration.dto';

export class FinancialConfigRoute implements Routes {
  public path = '/';
  public router = Router();
  public financialConfig: FinancialConfigurationController = new FinancialConfigurationController();

  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes() {
    // bank details
    this.router.post(`${this.path}bank-details`, ValidationMiddleware(BankDetailsDto), validateTokenMiddleware, this.financialConfig.postBankDetails);
  }
}
