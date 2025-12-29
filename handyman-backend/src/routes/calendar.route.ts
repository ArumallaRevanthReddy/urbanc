import { Router } from 'express';
import { Routes } from '@interfaces/routes.interface';
import { ValidationMiddleware } from '@middlewares/validation.middleware';
import { CalendarController } from '@/controllers/calendar.controller';
import { CreateCalendarShiftDto, CreateProfileDto, CreateorUpdateCalendarLeavesDto, PostBusinessHolidaysDto } from '@/dtos/calendar.dto';
import { validateTokenMiddleware } from '@/middlewares/validateToken.middleware';

export class CalendarRoute implements Routes {
  public path = '/';
  public router = Router();
  public calendar = new CalendarController();

  constructor() {
    this.initializeRoutes();
  }

  private initializeRoutes() {
    this.router.get(`${this.path}get-workshift`, validateTokenMiddleware, this.calendar.getCalendarWorkshifts);

    // workshifts
    this.router.post(
      `${this.path}create-workshift`,
      ValidationMiddleware(CreateCalendarShiftDto),
      validateTokenMiddleware,
      this.calendar.createCalendarWorkShift,
    );

    this.router.put(
      `${this.path}update-workshift/:id(\\d+)`,
      ValidationMiddleware(CreateCalendarShiftDto),
      validateTokenMiddleware,
      this.calendar.updateCalendarWorkShift,
    );

    this.router.delete(`${this.path}delete-workshift/:id(\\d+)`, validateTokenMiddleware, this.calendar.deleteWorkShift);

    // holidays
    this.router.get(`${this.path}get-calendar-holidays`, validateTokenMiddleware, this.calendar.getCalendarHolidays);

    this.router.post(
      `${this.path}post-holidays`,
      // ValidationMiddleware(PostBusinessHolidaysDto),
      validateTokenMiddleware,
      this.calendar.postCalendarHolidays,
    );

    // leaves
    this.router.get(`${this.path}get-calendar-leaves`, validateTokenMiddleware, this.calendar.getCalendarLeaves);

    this.router.post(
      `${this.path}create-profile`,
      ValidationMiddleware(CreateProfileDto),
      validateTokenMiddleware,
      this.calendar.createEmployeeProfile,
    );

    this.router.post(
      `${this.path}calendar-leaves`,
      ValidationMiddleware(CreateorUpdateCalendarLeavesDto),
      validateTokenMiddleware,
      this.calendar.createOrUpdateCalenderLeaves,
    );
  }
}
