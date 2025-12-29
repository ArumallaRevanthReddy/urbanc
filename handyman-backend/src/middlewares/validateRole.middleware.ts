import { EUserRole } from '@/enums/common.enum';
import { HttpException } from '@/exceptions/httpException';
import { IUser } from '@/interfaces/users.interface';
import { UserInfoService } from '@/services/userInfo.service';
import { NextFunction, Request, Response } from 'express';

export const validateRoleMiddleware =
  (roleIds: EUserRole[]) =>
  async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userDetails: IUser = UserInfoService.getUser();
      if (roleIds.includes(userDetails.role)) {
        next();
      } else {
        throw new HttpException(401, 'user unauthorized');
      }
    } catch (error) {
      next(error);
    }
  };
