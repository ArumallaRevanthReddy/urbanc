import {
  BUSINESS_SERVICE_INDUSTRY,
  BUSINESS_SERVICE_PRICE,
  SERVICE_CATEGORY,
  SERVICE_INDUSTRY,
  SERVICE_SKILLS,
  SERVICE_SUBCATEGORY,
  SERVICE_SUBCATEGORY_SKILLS,
} from '@/constants/db-tables.constant';
import { BusinessServiceIndustryDto, BusinessServicePriceDto, ServiceSkillsDto, ServiceSubCategoryDto } from '@/dtos/industry.dto';
import { EUserRole } from '@/enums/common.enum';
import { HttpException } from '@/exceptions/httpException';
import { IServiceCategoryPayload, IServiceIndustryPayload } from '@/interfaces/industry.interface';
import { IUser } from '@/interfaces/users.interface';
import { DBService } from '@/services/db.service';
import { UserInfoService } from '@/services/userInfo.service';
import {
  BusinessServiceIndustry,
  BusinessServicePrice,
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

  public getAllServiceIndustriesAndCategories = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const serviceIndustries = await this.dbService.findByAttribute<ServiceIndustry>(
        SERVICE_INDUSTRY.name,
        {},
        {
          ServiceCategory: {
            include: {
              ServiceSubCategory: {
                include: {
                  ServiceSubCategory_Skills: {
                    include: {
                      skill: true,
                    },
                  },
                },
              },
            },
          },
        },
      );
      res.status(200).json(serviceIndustries);
    } catch (error) {
      next(error);
    }
  };

  //   service industry
  public postServiceIndustry = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const serviceIndustryPayload: IServiceIndustryPayload = req.body;
      const createdServiceIndustry: ServiceIndustry = await this.dbService
        .create<ServiceIndustry>(SERVICE_INDUSTRY.name, { ...serviceIndustryPayload, image: false }, SERVICE_INDUSTRY.uniqueAttributes)
        .then((calendarTimePeriod: ServiceIndustry) => calendarTimePeriod);
      res.status(201).json({ message: 'service industry created successfully', createdServiceIndustry });
    } catch (error) {
      next(error);
    }
  };

  public updateServiceIndustry = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const industryId = Number(req.params.id);
      const serviceIndustryPayload: IServiceIndustryPayload = req.body;
      const updatedServiceIndustry: ServiceIndustry = await this.dbService
        .updateById(SERVICE_INDUSTRY.name, industryId, { ...serviceIndustryPayload })
        .then((serviceIndustry: ServiceIndustry[]) => serviceIndustry[0]);
      res.status(201).json({ message: 'service industry updated successfully', updatedServiceIndustry });
    } catch (error) {
      next(error);
    }
  };

  public deleteServiceIndustry = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const industryId = Number(req.params.id);
      const deletedServiceIndustry: ServiceIndustry = await this.dbService
        .delete(SERVICE_INDUSTRY.name, industryId)
        .then((serviceIndustry: ServiceIndustry[]) => serviceIndustry[0]);
      res.status(201).json({ message: 'service industry deleted successfully', deletedServiceIndustry });
    } catch (error) {
      next(error);
    }
  };

  //   service category
  public postServiceCategory = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const serviceCategoryPayload: IServiceCategoryPayload = req.body;
      const existingIndustry: ServiceIndustry = await this.dbService
        .findById(SERVICE_INDUSTRY.name, serviceCategoryPayload.industryId)
        .then((serviceIndustry: ServiceIndustry) => serviceIndustry);
      if (existingIndustry) throw new HttpException(409, 'provided industry id does not exist');
      const createdServiceCategory: ServiceCategory = await this.dbService
        .create(SERVICE_CATEGORY.name, { ...serviceCategoryPayload, image: false }, SERVICE_CATEGORY.uniqueAttributes)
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
      const existingIndustry: ServiceIndustry = await this.dbService
        .findById(SERVICE_INDUSTRY.name, serviceCategoryPayload.industryId)
        .then((serviceIndustry: ServiceIndustry) => serviceIndustry);
      if (existingIndustry) throw new HttpException(409, 'provided industry id does not exist');
      const updatedServiceCategory: ServiceCategory = await this.dbService
        .updateById(SERVICE_CATEGORY.name, categoryId, serviceCategoryPayload)
        .then((serviceCategory: ServiceCategory) => serviceCategory);

      res.status(201).json({ message: 'service category updated successfully', updatedServiceCategory });
    } catch (error) {
      next(error);
    }
  };

  public deleteServiceCategory = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const categoryId = Number(req.params.id);
      const existingServiceCategory: ServiceCategory = await this.dbService
        .findById(SERVICE_CATEGORY.name, categoryId)
        .then((serviceCategory: ServiceCategory) => serviceCategory);
      if (existingServiceCategory) {
        const deletedServiceCategory: ServiceCategory = await this.dbService
          .delete<ServiceCategory>(SERVICE_CATEGORY.name, categoryId)
          .then((serviceCategory: ServiceCategory) => serviceCategory);

        res.status(201).json({ message: 'service category deleted successfully', deletedServiceCategory });
      } else {
        throw new HttpException(409, 'given ServiceCategory id does not exist');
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

  // skills

  public getServiceSkills = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const serviceSkills: ServiceSkills[] = await this.dbService
        .findAll<ServiceSkills>(SERVICE_SKILLS.name)
        .then((Serviceskills: ServiceSkills[]) => Serviceskills);

      res.status(201).json({ serviceSkills });
    } catch (error) {
      next(error);
    }
  };

  public postServiceSkill = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const ServiceSkillspayload: ServiceSkillsDto = req.body;
      const existingServiceSkillsname: ServiceSkills = await this.dbService
        .findByAttribute<ServiceSkills>(SERVICE_SKILLS.name, { name: ServiceSkillspayload.name })
        .then((Serviceskills: ServiceSkills[]) => Serviceskills[0]);

      if (!existingServiceSkillsname) {
        await this.dbService.create<ServiceSkills>(SERVICE_SKILLS.name, ServiceSkillspayload, SERVICE_SKILLS.uniqueAttributes);
        res.status(201).json({ message: 'Service Skills created succesfully' });
      } else {
        throw new HttpException(409, 'Service Skills already exist');
      }
    } catch (error) {
      next(error);
    }
  };

  public updateServiceSkill = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const serviceSkillsId = Number(req.params.id);
      const newName: ServiceSkillsDto = req.body;
      const existingname: ServiceSkills = await this.dbService
        .findByAttribute<ServiceSkills>(SERVICE_SKILLS.name, { name: newName.name })
        .then((Serviceskills: ServiceSkills[]) => Serviceskills[0]);
      if (existingname) {
        throw new HttpException(409, 'Already exist in database');
      }
      await this.dbService.updateById(SERVICE_SKILLS.name, serviceSkillsId, { name: newName.name });
      res.status(200).json({ message: 'ServiceSkills name updated successfully' });
    } catch (error) {
      next(error);
    }
  };

  public deleteServiceSkill = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const serviceSkillsId = Number(req.params.id);
      const isAssociated: boolean = await this.isServiceSkillsAssociatedWithSubCategory(serviceSkillsId);
      if (isAssociated) {
        throw new HttpException(409, 'Cannot delete ServiceSkills associated with ServiceSubCategory.');
      }
      await this.dbService.delete(SERVICE_SKILLS.name, serviceSkillsId);
      res.status(200).json({ message: 'ServiceSkills deleted successfully.' });
    } catch (error) {
      next(error);
    }
  };

  private async isServiceSkillsAssociatedWithSubCategory(serviceSkillsId: number): Promise<boolean> {
    const conditions = { skillId: serviceSkillsId };
    const associatedSubCategorySkills: ServiceSubCategory[] = await this.dbService.findByAttribute(SERVICE_SUBCATEGORY_SKILLS.name, conditions);
    return associatedSubCategorySkills.length > 0;
  }

  private async isValidServiceIndustry(industryId: number, next: NextFunction): Promise<boolean> {
    try {
      const existingBusinessIndustry: BusinessServiceIndustry = await this.dbService
        .findById(BUSINESS_SERVICE_INDUSTRY.name, industryId)
        .then((serviceIndustry: BusinessServiceIndustry) => serviceIndustry);
      if (!existingBusinessIndustry) throw new HttpException(409, 'provided industry id does not exist');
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
    try {
      if (skillIds.length === Array(new Set(skillIds)).length) throw new HttpException(409, 'duplicate skill ids are present');
      const existingSkillIds: number[] = await this.dbService
        .findAll(SERVICE_SKILLS.name)
        .then((skills: ServiceSkills[]) => skills.map((skill: ServiceSkills): number => skill.id));
      skillIds.forEach((skillId: number) => {
        if (!existingSkillIds.includes(skillId)) throw new HttpException(409, 'invalid skill ids');
      });
      return true;
    } catch (error) {
      next(error);
    }
  }

  /** business owner flow */
  public getBusinessServiceIndustries = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const businessId: number = UserInfoService.getUser().businessId;
      const serviceIndustries: ServiceIndustry[] = await this.dbService.findAll(SERVICE_INDUSTRY.name);
      const selectedServiceIndustryIds: number[] = await this.dbService
        .findByAttribute(BUSINESS_SERVICE_INDUSTRY.name, { businessId })
        .then((selectedIndustries: BusinessServiceIndustry[]) => selectedIndustries.map((industry: BusinessServiceIndustry) => industry.industryId));
      res.status(200).json({ serviceIndustries, selectedServiceIndustryIds });
    } catch (error) {
      next(error);
    }
  };

  public postBusinessServiceIndustries = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const businessId: number = UserInfoService.getUser().businessId;
      const payload: BusinessServiceIndustryDto = req.body;
      const selectedIndustryIds: number[] = payload.industryIds;
      const existingBusinessIndustryIds: number[] = await this.dbService
        .findByAttribute(BUSINESS_SERVICE_INDUSTRY.name, { businessId })
        .then((industries: BusinessServiceIndustry[]) => industries.map((industry: BusinessServiceIndustry) => industry.id));
      const areValidIndustryIds: boolean = await this.areValidIndustryIds(selectedIndustryIds, next);
      if (areValidIndustryIds) {
        for (let i = 0; i < selectedIndustryIds.length; i++) {
          if (!existingBusinessIndustryIds.includes(selectedIndustryIds[i])) {
            await this.dbService.create<BusinessServiceIndustry>(
              BUSINESS_SERVICE_INDUSTRY.name,
              { businessId, industryId: selectedIndustryIds[i] },
              SERVICE_SUBCATEGORY_SKILLS.uniqueAttributes,
            );
          }
        }
      }
      await this.populateBusinessServiceIndustry(existingBusinessIndustryIds, selectedIndustryIds, businessId, next);
      res.status(201).json({ message: 'service industries registered successfully' });
    } catch (error) {
      next(error);
    }
  };

  /** service prices */
  public getServicePrices = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const businessId: number = UserInfoService.getUser().businessId;
      const servicePrices: BusinessServicePrice[] = await this.dbService.findByAttribute<BusinessServicePrice>(BUSINESS_SERVICE_PRICE.name, {
        businessId,
      });

      res.status(200).json({ servicePrices });
    } catch (error) {
      next(error);
    }
  };

  public postServicePrice = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const businessId: number = UserInfoService.getUser().businessId;
      const servicePricePayload: BusinessServicePriceDto = req.body;
      const createdServicePrices: BusinessServicePrice = await this.dbService.create(
        BUSINESS_SERVICE_PRICE.name,
        { ...servicePricePayload, businessId },
        BUSINESS_SERVICE_PRICE.uniqueAttributes,
      );

      res.status(201).json({ message: 'service price details posted succesfuly', createdServicePrices });
    } catch (error) {
      next(error);
    }
  };

  public updateServicePrice = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const businessId: number = UserInfoService.getUser().businessId;
      const skillId = Number(req.params.id);
      const servicePricePayload: Omit<BusinessServicePriceDto, 'skillId'> = req.body;
      const updatedServicePrices: BusinessServicePrice = await this.dbService
        .update(BUSINESS_SERVICE_PRICE.name, { skillId, businessId }, { ...servicePricePayload })
        .then((service: BusinessServicePrice[]) => service[0]);

      res.status(201).json({ message: 'service price details posted succesfuly', updatedServicePrices });
    } catch (error) {
      next(error);
    }
  };

  public deleteServicePrice = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const businessId: number = UserInfoService.getUser().businessId;
      const skillId = Number(req.params.id);
      const deletedServicePrices: BusinessServicePrice = await this.dbService
        .deleteByCondition(BUSINESS_SERVICE_PRICE.name, {
          skillId,
          businessId,
        })
        .then((service: BusinessServicePrice[]) => service[0]);

      res.status(201).json({ message: 'service price details posted succesfuly', deletedServicePrices });
    } catch (error) {
      next(error);
    }
  };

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

  private async areValidIndustryIds(industryIds: number[], next: NextFunction): Promise<boolean> {
    const existingIndustryIds: number[] = await this.dbService
      .findAll<ServiceIndustry>(SERVICE_INDUSTRY.name)
      .then((industries: ServiceIndustry[]) => industries.map((industry: ServiceIndustry): number => industry.id));
    try {
      industryIds.forEach((industryId: number) => {
        if (!existingIndustryIds.includes(industryId)) throw new HttpException(409, 'invalid industry ids');
      });
      return true;
    } catch (error) {
      next(error);
    }
  }

  private async populateBusinessServiceIndustry(
    existingIndustryIds: number[],
    industryIds: number[],
    businessId: number,
    next: NextFunction,
  ): Promise<void> {
    try {
      for (let i = 0; i < industryIds.length; i++) {
        if (!existingIndustryIds.includes(industryIds[i])) {
          await this.dbService.create<BusinessServiceIndustry>(
            BUSINESS_SERVICE_INDUSTRY.name,
            { businessId, industryId: industryIds[i] },
            BUSINESS_SERVICE_INDUSTRY.uniqueAttributes,
          );
        }
      }
      await this.dbService.deleteByCustomCondition<ServiceSubCategory_Skills>(BUSINESS_SERVICE_INDUSTRY.name, {
        businessId,
        NOT: { industryId: { in: industryIds } },
      });
    } catch (error) {
      next(error);
    }
  }
}
