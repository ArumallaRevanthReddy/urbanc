import { NextFunction, Request, Response } from 'express';
import { Container } from 'typedi';
import { DBService } from '@/services/db.service';
import { AuthService } from '@/services/auth.service';
import { AuthUser, AuthBusinessOwner, ProductCredentials } from '@prisma/client';
import { HttpException } from '@/exceptions/httpException';
import { AUTHUSER, AUTH_BUSINESS_OWNER, PRODUCT_CREDENTIALS } from '@/constants/db-tables.constant';
import { EUserRole } from '@/enums/common.enum';

export class AuthController {
  private dbService = Container.get(DBService);
  private authService = Container.get(AuthService);

  public logIn = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { password, email } = req.body;
      const user: AuthUser = await this.dbService
        .findAll<AuthUser>(AUTHUSER.name)
        .then((users: AuthUser[]) => users.filter(user => user.email === email)[0]);
      if (user && password === user.pwd) {
        const businessOwner: AuthBusinessOwner = (
          await this.dbService.findByAttribute<AuthBusinessOwner>(AUTH_BUSINESS_OWNER.name, { email: user.email })
        )[0];
        const accessToken: string = this.authService.generateAccessToken(user, businessOwner?.businessId);
        res.status(200).json({ accessToken });
      } else {
        res.status(401);
        throw new Error('email and password are not valid');
      }
    } catch (error) {
      next(error);
    }
  };

  public register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const pwd: string = req.body.password;
      const email: string = req.body.email;
      const licenseKey: string = req.body.licenseKey;
      const role: number = req.body.role;
      const productCredentials: ProductCredentials = await this.dbService
        .findAll<ProductCredentials>(PRODUCT_CREDENTIALS.name)
        .then((products: ProductCredentials[]) => products.filter(product => product.email === email && product.licenseKey === licenseKey)[0]);
      if (productCredentials && productCredentials !== null) {
        const userAvailable: AuthUser = await this.dbService
          .findByAttribute<AuthUser>(AUTHUSER.name, { email })
          .then((users: AuthUser[]) => users[0]);
        if (!productCredentials.isActive && !userAvailable) {
          await this.dbService.create<AuthUser>(AUTHUSER.name, { email, pwd, roleId: EUserRole.BusinessOwner }, AUTHUSER.uniqueAttributes);
          await this.dbService.create<AuthBusinessOwner>(
            AUTH_BUSINESS_OWNER.name,
            { email, businessId: productCredentials.businessId },
            AUTH_BUSINESS_OWNER.uniqueAttributes,
          );
          await this.dbService.update<ProductCredentials>(
            PRODUCT_CREDENTIALS.name,
            { businessId: productCredentials.businessId },
            { isActive: true },
            true,
          );
          // await this.dbService.transaction([createAuthUser, createBusinessOwner, activateProduct]);
          res.status(200).json({ message: 'user registered succesfully' });
        } else {
          throw new HttpException(400, 'user already exists');
        }
      } else {
        throw new HttpException(400, 'credentials are not valid');
      }
    } catch (error) {
      next(error);
    }
  };
}
