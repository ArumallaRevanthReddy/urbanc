/**import {
  BUSINESS_SERVICE_INDUSTRY,
  SERVICE_CATEGORY,
  SERVICE_INDUSTRY,
  SERVICE_SKILLS,
  SERVICE_SUBCATEGORY,
  SERVICE_SUBCATEGORY_SKILLS,
} from '@/constants/db-tables.constant';
import { ServiceSubCategoryDto } from '@/dtos/industry.dto';
import { EUserRole } from '@/enums/common.enum';
import { HttpException } from '@/exceptions/httpException';
import { IServiceCategoryPayload, IServiceIndustryPayload } from '@/interfaces/industry.interface';
import { IUser } from '@/interfaces/users.interface';
import { DBService } from '@/services/db.service';
import { UserInfoService } from '@/services/userInfo.service';
import {
  BusinessServiceIndustry,
  ServiceCategory,
  ServiceIndustry,
  ServiceSkills,
  ServiceSubCategory,
  ServiceSubCategory_Skills,
} from '@prisma/client';
import { NextFunction, Request, Response } from 'express';
import Container from 'typedi';

export class IndustryController {
  private dbService = Container.get(DBService);

  //   service industry
  public postServiceIndustry = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userDetails: IUser = UserInfoService.getUser();
      const businessId: number | null = userDetails.businessId;
      const serviceIndustryPayload: IServiceIndustryPayload = req.body;
      const serviceIndustry: ServiceIndustry = await this.getServiceIndustry(serviceIndustryPayload);
      const existingBusinessIndustry: BusinessServiceIndustry = await this.dbService
        .findByAttribute(BUSINESS_SERVICE_INDUSTRY.name, { businessId, industryId: serviceIndustry.id })
        .then((industries: BusinessServiceIndustry[]) => industries[0]);
      if (existingBusinessIndustry) {
        throw new HttpException(409, 'service industry already exists');
      } else {
        await this.dbService.create<BusinessServiceIndustry>(
          BUSINESS_SERVICE_INDUSTRY.name,
          { businessId, industryId: serviceIndustry.id, image: false },
          BUSINESS_SERVICE_INDUSTRY.uniqueAttributes,
        );
        res.status(201).json({ message: 'service industry created successfully' });
      }
    } catch (error) {
      next(error);
    }
  };

  public updateServiceIndustry = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userDetails: IUser = UserInfoService.getUser();
      const businessId: number = userDetails.businessId;
      const businessIndustryId = Number(req.params.id);
      const serviceIndustryPayload: IServiceIndustryPayload = req.body;
      const serviceIndustry: ServiceIndustry = await this.getServiceIndustry(serviceIndustryPayload);

      const existingBusinessIndustry: BusinessServiceIndustry = await this.dbService
        .findById(BUSINESS_SERVICE_INDUSTRY.name, businessIndustryId)
        .then((businessIndustry: BusinessServiceIndustry) => businessIndustry);

      if (existingBusinessIndustry.businessId !== businessId) {
        throw new HttpException(409, 'given BusinessServiceIndustry id does not exist');
      } else {
        const updatedServiceIndustry: BusinessServiceIndustry = await this.dbService
          .updateById(BUSINESS_SERVICE_INDUSTRY.name, businessIndustryId, { industryId: serviceIndustry.id })
          .then((serviceIndustry: BusinessServiceIndustry[]) => serviceIndustry[0]);
        res.status(201).json({ message: 'service industry updated successfully', updatedServiceIndustry });
      }
    } catch (error) {
      next(error);
    }
  };

  public deleteServiceIndustry = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const businessId: number = UserInfoService.getUser().businessId;
      const businessIndustryId = Number(req.params.id);
      const existingBusinessIndustry: BusinessServiceIndustry = await this.dbService
        .findById(BUSINESS_SERVICE_INDUSTRY.name, businessIndustryId)
        .then((businessIndustry: BusinessServiceIndustry) => businessIndustry);

      if (existingBusinessIndustry.businessId !== businessId) {
        throw new HttpException(409, 'given BusinessServiceIndustry id does not exist');
      } else {
        const deletedServiceIndustry: BusinessServiceIndustry = await this.dbService
          .delete(BUSINESS_SERVICE_INDUSTRY.name, businessIndustryId)
          .then((serviceIndustry: BusinessServiceIndustry[]) => serviceIndustry[0]);
        res.status(201).json({ message: 'service industry updated successfully', deletedServiceIndustry });
      }
    } catch (error) {
      next(error);
    }
  };

  //   service category
  public postServiceCategory = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const businessId: number = UserInfoService.getUser().businessId;
      const serviceCategoryPayload: IServiceCategoryPayload = req.body;
      const existingBusinessIndustry: BusinessServiceIndustry = await this.dbService
        .findById(BUSINESS_SERVICE_INDUSTRY.name, serviceCategoryPayload.industryId)
        .then((serviceIndustry: BusinessServiceIndustry) => serviceIndustry);
      if (existingBusinessIndustry.businessId !== businessId) throw new HttpException(409, 'provided industry id does not exist');
      const createdServiceCategory: ServiceCategory = await this.dbService
        .create(SERVICE_CATEGORY.name, { ...serviceCategoryPayload, image: null }, SERVICE_CATEGORY.uniqueAttributes)
        .then((serviceCategory: ServiceCategory) => serviceCategory);

      res.status(201).json({ message: 'service category created successfully', createdServiceCategory });
    } catch (error) {
      next(error);
    }
  };

  public updateServiceCategory = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const categoryId = Number(req.params.id);
      const serviceCategoryPayload: IServiceCategoryPayload = req.body;
      const isValidServiceCategory: boolean = await this.isValidServiceCategory(categoryId, next);
      const isValidServiceIndustry: boolean = await this.isValidServiceIndustry(serviceCategoryPayload.industryId, next);
      if (isValidServiceCategory && isValidServiceIndustry) {
        const updatedServiceCategory: ServiceCategory = await this.dbService
          .updateById(SERVICE_CATEGORY.name, categoryId, serviceCategoryPayload)
          .then((serviceCategory: ServiceCategory) => serviceCategory);

        res.status(201).json({ message: 'service category updated successfully', updatedServiceCategory });
      }
    } catch (error) {
      next(error);
    }
  };

  public deleteServiceCategory = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const categoryId = Number(req.params.id);
      const isValidServiceCategory: boolean = await this.isValidServiceCategory(categoryId, next);
      if (isValidServiceCategory) {
        const deletedServiceCategory: ServiceCategory = await this.dbService
          .delete<ServiceCategory>(SERVICE_CATEGORY.name, categoryId)
          .then((serviceCategory: ServiceCategory) => serviceCategory);

        res.status(201).json({ message: 'service category deleted successfully', deletedServiceCategory });
      }
    } catch (error) {
      next(error);
    }
  };

  //   subcategory
  public postServiceSubCategory2 = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const serviceSubCategoryPayload: ServiceSubCategoryDto = req.body;
      const skillIds: number[] = serviceSubCategoryPayload.skillIds;
      const areValidSkillIds: boolean = await this.areValidSkillIds(skillIds, next);
      const isValidServiceCategory: boolean = await this.isValidServiceCategory(serviceSubCategoryPayload.categoryId, next);
      delete serviceSubCategoryPayload.skillIds;
      if (isValidServiceCategory && areValidSkillIds) {
        const createdServiceSubCategory: ServiceSubCategory = await this.dbService
          .create<ServiceSubCategory>(SERVICE_SUBCATEGORY.name, { ...serviceSubCategoryPayload, image: null }, SERVICE_SUBCATEGORY.uniqueAttributes)
          .then((serviceSubCategory: ServiceSubCategory) => serviceSubCategory);
        await this.populateSubcategorySkills(createdServiceSubCategory.id, skillIds, next);

        res.status(201).json({ message: 'service sub category created successfully', createdServiceSubCategory });
      }
    } catch (error) {
      next(error);
    }
  };

  public updateServiceSubCategory2 = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const subCategoryId = Number(req.params.id);
      const serviceSubCategoryPayload: ServiceSubCategoryDto = req.body;
      const skillIds: number[] = serviceSubCategoryPayload.skillIds;
      const areValidSkillIds: boolean = await this.areValidSkillIds(skillIds, next);
      const isValidServiceSubCategory: boolean = await this.isValidServiceSubCategory(subCategoryId, next);
      const isValidServiceCategory: boolean = await this.isValidServiceCategory(serviceSubCategoryPayload.categoryId, next);
      delete serviceSubCategoryPayload.skillIds;
      if (isValidServiceSubCategory && areValidSkillIds && isValidServiceCategory) {
        const updatedServiceSubCategory: ServiceSubCategory = await this.dbService
          .updateById<ServiceSubCategory>(SERVICE_SUBCATEGORY.name, subCategoryId, serviceSubCategoryPayload)
          .then((subcategory: ServiceSubCategory) => subcategory);
        await this.populateSubcategorySkills(subCategoryId, skillIds, next);

        res.status(201).json({ message: 'service sub category updated successfully', updatedServiceSubCategory });
      }
    } catch (error) {
      next(error);
    }
  };

  public deleteServiceSubCategory2 = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const subCategoryId = Number(req.params.id);
      const isValidServiceSubCategory: boolean = await this.isValidServiceSubCategory(subCategoryId, next);
      if (isValidServiceSubCategory) {
        const updatedServiceSubCategory: ServiceSubCategory = await this.dbService
          .delete<ServiceSubCategory>(SERVICE_SUBCATEGORY.name, subCategoryId)
          .then((subcategory: ServiceSubCategory) => subcategory);

        res.status(201).json({ message: 'service sub category updated successfully', updatedServiceSubCategory });
      }
    } catch (error) {
      next(error);
    }
  };

  private async getServiceIndustry(serviceIndustry: IServiceIndustryPayload): Promise<ServiceIndustry> {
    const userDetails: IUser = UserInfoService.getUser();
    const isDefault: boolean = userDetails.role === EUserRole.SuperAdmin && userDetails.businessId === null;
    const industry: ServiceIndustry | undefined = await this.dbService
      .findByAttribute<ServiceIndustry>(SERVICE_INDUSTRY.name, { name: serviceIndustry.name, description: serviceIndustry.description, isDefault })
      .then((serviceIndustry: ServiceIndustry[]) => (serviceIndustry ? serviceIndustry[0] : undefined));
    if (!industry) {
      const createdServiceIndustry: ServiceIndustry = await this.dbService
        .create<ServiceIndustry>(SERVICE_INDUSTRY.name, { ...serviceIndustry, isDefault }, SERVICE_INDUSTRY.uniqueAttributes)
        .then((calendarTimePeriod: ServiceIndustry) => calendarTimePeriod);
      return createdServiceIndustry;
    } else {
      return industry;
    }
  }

  private async isValidServiceIndustry(industryId: number, next: NextFunction): Promise<boolean> {
    try {
      const businessId: number = UserInfoService.getUser().businessId;
      const existingBusinessIndustry: BusinessServiceIndustry = await this.dbService
        .findById(BUSINESS_SERVICE_INDUSTRY.name, industryId)
        .then((serviceIndustry: BusinessServiceIndustry) => serviceIndustry);
      if (existingBusinessIndustry.businessId !== businessId) throw new HttpException(409, 'provided industry id does not exist');
      return true;
    } catch (error) {
      next(error);
    }
  }

  private async isValidServiceCategory(categoryId: number, next: NextFunction): Promise<boolean> {
    try {
      const existingServiceCategory: ServiceCategory = await this.dbService
        .findById(SERVICE_CATEGORY.name, categoryId)
        .then((serviceCategory: ServiceCategory) => serviceCategory);
      if (existingServiceCategory) {
        const isValidServiceIndustry: boolean = await this.isValidServiceIndustry(existingServiceCategory.industryId, next);
        if (isValidServiceIndustry) return true;
      }
      throw new HttpException(409, 'provided category id does not exist');
    } catch (error) {
      next(error);
    }
  }

  private async isValidServiceSubCategory(subcategoryId: number, next: NextFunction): Promise<boolean> {
    try {
      const existingServiceSubCategory: ServiceSubCategory = await this.dbService
        .findById<ServiceSubCategory>(SERVICE_SUBCATEGORY.name, subcategoryId)
        .then((subcategory: ServiceSubCategory) => subcategory);
      if (existingServiceSubCategory) {
        const isValidServiceCategory: boolean = await this.isValidServiceCategory(existingServiceSubCategory.categoryId, next);
        if (isValidServiceCategory) return true;
      }
      throw new HttpException(409, 'provided subcategory id does not exist');
    } catch (error) {
      next(error);
    }
  }

  private async areValidSkillIds(skillIds: number[], next: NextFunction): Promise<boolean> {
    const businessId: number = UserInfoService.getUser().businessId;
    try {
      if (skillIds.length === Array(new Set(skillIds)).length) throw new HttpException(409, 'duplicate skill ids are present');
      const existingSkillIds: number[] = await this.dbService
        .findByAttribute(SERVICE_SKILLS.name, { businessId })
        .then((skills: ServiceSkills[]) => skills.map((skill: ServiceSkills): number => skill.id));
      skillIds.forEach((skillId: number) => {
        if (!existingSkillIds.includes(skillId)) throw new HttpException(409, 'invalid skill ids');
      });
      return true;
    } catch (error) {
      next(error);
    }
  }

  private async populateSubcategorySkills(subCategoryId: number, skillIds: number[], next: NextFunction): Promise<void> {
    try {
      const existingSkillIds: number[] = await this.dbService
        .findByAttribute<ServiceSubCategory_Skills>(SERVICE_SUBCATEGORY_SKILLS.name, { subCategoryId })
        .then((skills: ServiceSubCategory_Skills[]) => skills.map((skill: ServiceSubCategory_Skills): number => skill.skillId));
      for (let i = 0; i < skillIds.length; i++) {
        if (!existingSkillIds.includes(skillIds[i])) {
          await this.dbService.create<ServiceSubCategory_Skills>(
            SERVICE_SUBCATEGORY_SKILLS.name,
            { subCategoryId, skillId: skillIds[i] },
            SERVICE_SUBCATEGORY_SKILLS.uniqueAttributes,
          );
        }
      }
      await this.dbService.deleteByCustomCondition<ServiceSubCategory_Skills>(SERVICE_SUBCATEGORY_SKILLS.name, {
        subCategoryId: subCategoryId,
        NOT: { skillId: { in: skillIds } },
      });
    } catch (error) {
      next(error);
    }
  }
}*/
