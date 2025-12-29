import { Router } from 'express';
import { Routes } from '@interfaces/routes.interface';
import { ValidationMiddleware } from '@middlewares/validation.middleware';
import { validateTokenMiddleware } from '@/middlewares/validateToken.middleware';
import {
  BusinessServiceIndustryDto,
  BusinessServicePriceDto,
  ServiceCategoryDto,
  ServiceIndustryDto,
  ServiceSkillsDto,
  ServiceSubCategoryDto,
  UpdateServicePriceDto,
} from '@/dtos/industry.dto';
import { IndustryController } from '@/controllers/industry.controller';
import { validateRoleMiddleware } from '@/middlewares/validateRole.middleware';
import { EUserRole } from '@/enums/common.enum';

export class IndustryRoute implements Routes {
  public path = '/';
  public router = Router();
  public industry: IndustryController = new IndustryController();

  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes() {
    this.router.get(
      `${this.path}get-service-industries`,
      validateTokenMiddleware,
      validateRoleMiddleware([EUserRole.SuperAdmin]),
      this.industry.getAllServiceIndustriesAndCategories,
    );

    // service industry
    this.router.post(
      `${this.path}create-service-industry`,
      ValidationMiddleware(ServiceIndustryDto),
      validateTokenMiddleware,
      validateRoleMiddleware([EUserRole.SuperAdmin]),
      this.industry.postServiceIndustry,
    );

    this.router.put(
      `${this.path}update-service-industry/:id(\\d+)`,
      ValidationMiddleware(ServiceIndustryDto),
      validateTokenMiddleware,
      validateRoleMiddleware([EUserRole.SuperAdmin]),
      this.industry.updateServiceIndustry,
    );

    this.router.delete(
      `${this.path}delete-service-industry/:id(\\d+)`,
      validateTokenMiddleware,
      validateRoleMiddleware([EUserRole.SuperAdmin]),
      this.industry.deleteServiceIndustry,
    );

    // service category
    this.router.post(
      `${this.path}create-service-category`,
      ValidationMiddleware(ServiceCategoryDto),
      validateTokenMiddleware,
      validateRoleMiddleware([EUserRole.SuperAdmin]),
      this.industry.postServiceCategory,
    );

    this.router.put(
      `${this.path}update-service-category/:id(\\d+)`,
      ValidationMiddleware(ServiceCategoryDto),
      validateTokenMiddleware,
      validateRoleMiddleware([EUserRole.SuperAdmin]),
      this.industry.updateServiceCategory,
    );

    this.router.delete(
      `${this.path}delete-service-category/:id(\\d+)`,
      validateTokenMiddleware,
      validateRoleMiddleware([EUserRole.SuperAdmin]),
      this.industry.deleteServiceCategory,
    );

    // service subcategory
    this.router.post(
      `${this.path}create-service-subcategory`,
      ValidationMiddleware(ServiceSubCategoryDto),
      validateTokenMiddleware,
      validateRoleMiddleware([EUserRole.SuperAdmin]),
      this.industry.postServiceSubCategory2,
    );

    this.router.put(
      `${this.path}update-service-subcategory/:id(\\d+)`,
      ValidationMiddleware(ServiceSubCategoryDto),
      validateTokenMiddleware,
      validateRoleMiddleware([EUserRole.SuperAdmin]),
      this.industry.updateServiceSubCategory2,
    );

    this.router.delete(
      `${this.path}delete-service-subcategory/:id(\\d+)`,
      validateTokenMiddleware,
      validateRoleMiddleware([EUserRole.SuperAdmin]),
      this.industry.deleteServiceSubCategory2,
    );

    // skills
    this.router.get(
      `${this.path}get-skills`,
      validateTokenMiddleware,
      validateRoleMiddleware([EUserRole.SuperAdmin]),
      this.industry.postServiceSkill,
    );

    this.router.post(
      `${this.path}create-skills`,
      validateTokenMiddleware,
      ValidationMiddleware(ServiceSkillsDto),
      validateRoleMiddleware([EUserRole.SuperAdmin]),
      this.industry.postServiceSkill,
    );

    this.router.put(
      `${this.path}update-skills/:id(\\d+)`,
      validateTokenMiddleware,
      ValidationMiddleware(ServiceSkillsDto),
      validateRoleMiddleware([EUserRole.SuperAdmin]),
      this.industry.updateServiceSkill,
    );
    this.router.delete(
      `${this.path}delete-skills/:id(\\d+)`,
      validateTokenMiddleware,
      validateRoleMiddleware([EUserRole.SuperAdmin]),
      this.industry.deleteServiceSkill,
    );

    // business owner flow
    this.router.get(
      `${this.path}business-service-industries`,
      validateTokenMiddleware,
      validateRoleMiddleware([EUserRole.BusinessOwner]),
      this.industry.getBusinessServiceIndustries,
    );
    this.router.post(
      `${this.path}business-service-industries`,
      ValidationMiddleware(BusinessServiceIndustryDto),
      validateTokenMiddleware,
      validateRoleMiddleware([EUserRole.BusinessOwner]),
      this.industry.postBusinessServiceIndustries,
    );

    // service price
    this.router.get(
      `${this.path}get-service-prices`,
      validateTokenMiddleware,
      validateRoleMiddleware([EUserRole.BusinessOwner]),
      this.industry.getServicePrices,
    );

    this.router.post(
      `${this.path}create-service-price`,
      ValidationMiddleware(BusinessServicePriceDto),
      validateTokenMiddleware,
      validateRoleMiddleware([EUserRole.BusinessOwner]),
      this.industry.postServicePrice,
    );

    this.router.put(
      `${this.path}update-service-price/:id(\\d+)`,
      ValidationMiddleware(UpdateServicePriceDto),
      validateTokenMiddleware,
      validateRoleMiddleware([EUserRole.BusinessOwner]),
      this.industry.updateServicePrice,
    );

    this.router.delete(
      `${this.path}delete-service-price/:id(\\d+)`,
      validateTokenMiddleware,
      validateRoleMiddleware([EUserRole.BusinessOwner]),
      this.industry.deleteServicePrice,
    );
  }
}
