import { Router } from 'express';
import { AuthController } from '@controllers/auth.controller';
import { CreateUserDto, LoginDto } from '@dtos/users.dto';
import { Routes } from '@interfaces/routes.interface';
import { ValidationMiddleware } from '@middlewares/validation.middleware';
import { CalendarController } from '@/controllers/calendar.controller';

export class AuthRoute implements Routes {
  public path = '/';
  public router = Router();
  public auth = new AuthController();
  public calendar = new CalendarController();

  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes() {
    this.router.post(`${this.path}login`, ValidationMiddleware(LoginDto), this.auth.logIn);
    this.router.post(`${this.path}register`, ValidationMiddleware(CreateUserDto), this.auth.register);
  }
}
