import {
  BUSINESS_HOLIDAY,
  CALENDAR_BREAKTIME,
  CALENDAR_HOLIDAY,
  CALENDAR_LEAVES,
  CALENDAR_TIMEPERIOD,
  CALENDAR_WORKSHIFT,
  EMPLOYEE_PROFILE,
} from '@/constants/db-tables.constant';
import { EHolidayType } from '@/enums/common.enum';
import { EWorkshift } from '@/enums/workshift.enum';
import { HttpException } from '@/exceptions/httpException';
import {
  ICalendarHolidaysPayload,
  ICalendarTimePeriod,
  ICalendarWorkshift,
  ICalenderLeaves,
  IDefaultWorkshiftObject,
  IEmployeeProfilePayload,
} from '@/interfaces/calendar.interface';
import { DBService } from '@/services/db.service';
import { UserInfoService } from '@/services/userInfo.service';
import {
  CalendarLeaves,
  CalendarWorkshift,
  CalendarBreakTime,
  CalendarTimePeriod,
  EmployeeProfile,
  CalendarHoliday,
  BusinessHoliday,
} from '@prisma/client';
import { NextFunction, Request, Response } from 'express';
import { Container } from 'typedi';

export class CalendarController {
  private dbService = Container.get(DBService);

  private getTimePeriod = async (timePeriod: ICalendarTimePeriod): Promise<CalendarTimePeriod> => {
    const period: CalendarTimePeriod | undefined = await this.dbService
      .findByAttribute<CalendarTimePeriod>(CALENDAR_TIMEPERIOD.name, { startTime: timePeriod.startTime, endTime: timePeriod.endTime })
      .then((timePeriod: CalendarTimePeriod[]) => (timePeriod ? timePeriod[0] : undefined));
    if (!period) {
      const createdTimePeriod: CalendarTimePeriod = await this.dbService
        .create<CalendarTimePeriod>(CALENDAR_TIMEPERIOD.name, timePeriod, CALENDAR_TIMEPERIOD.uniqueAttributes)
        .then((calendarTimePeriod: CalendarTimePeriod) => calendarTimePeriod);
      return createdTimePeriod;
    } else {
      return period;
    }
  };

  private updateCalendarBreaks = async (existingShiftId: number, breaks: ICalendarTimePeriod[]): Promise<void> => {
    const existingBreaks: CalendarBreakTime[] = await this.dbService
      .findByAttribute(CALENDAR_BREAKTIME.name, { workshiftId: existingShiftId })
      .then((breaks: CalendarBreakTime[]) => breaks);
    let breakIds: number[] = [...existingBreaks.map((existingBreak: CalendarBreakTime) => existingBreak.breakId)];

    for (let i = 0; i < breaks.length; i++) {
      const breakId: number = (await this.getTimePeriod({ startTime: breaks[i].startTime, endTime: breaks[i].endTime })).id;
      const breakExists: boolean = existingBreaks.filter((item: CalendarBreakTime) => item.breakId === breakId).length !== 0;
      if (!breakExists) {
        await this.dbService.create<CalendarBreakTime>(
          CALENDAR_BREAKTIME.name,
          { workshiftId: existingShiftId, breakId },
          CALENDAR_BREAKTIME.uniqueAttributes,
        );
      } else {
        breakIds = breakIds.filter((item: number) => item !== breakId);
      }
    }

    for (let i = 0; i < breakIds.length; i++) {
      await this.dbService.deleteByCondition<CalendarBreakTime>(CALENDAR_BREAKTIME.name, { workshiftId: existingShiftId, breakId: breakIds[i] });
    }
  };

  public createCalendarWorkShift = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const workshiftPayload: ICalendarWorkshift = req.body;
      let workshiftName: string = workshiftPayload.workshiftName;
      const userDetails = UserInfoService.getUser();
      const existingWorkShifts: CalendarWorkshift[] = await this.dbService
        .findAll<CalendarWorkshift>(CALENDAR_WORKSHIFT.name)
        .then((workshifts: CalendarWorkshift[]) => workshifts.filter(workshift => workshift.businessId === userDetails.businessId));
      const shiftTimePeriodId: number = (await this.getTimePeriod(workshiftPayload.shift)).id;
      if (workshiftPayload.isRegularShift) workshiftName = EWorkshift.Regular;
      const workshift: CalendarWorkshift = existingWorkShifts.find(workshift => workshift.workshiftName === workshiftPayload.workshiftName);
      if (workshift) throw new HttpException(403, 'wokshift with given name already exists');
      else {
        const createdWorkshift: CalendarWorkshift = await this.dbService
          .create<CalendarWorkshift>(
            CALENDAR_WORKSHIFT.name,
            { workshiftName, businessId: userDetails.businessId, shiftId: shiftTimePeriodId },
            CALENDAR_WORKSHIFT.uniqueAttributes,
          )
          .then((workshift: CalendarWorkshift) => workshift);

        await this.updateCalendarBreaks(createdWorkshift.id, workshiftPayload.breaks);
        res.status(201).json({ message: 'workshift created succesfully' });
      }
    } catch (error) {
      next(error);
    }
  };

  public updateCalendarWorkShift = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const workshiftPayload: ICalendarWorkshift = req.body;
      const workshiftId = Number(req.params.id);
      const workshift: CalendarWorkshift = await this.dbService
        .findById(CALENDAR_WORKSHIFT.name, workshiftId)
        .then((workshift: CalendarWorkshift) => workshift);
      const shiftTimePeriodId: number = (await this.getTimePeriod(workshiftPayload.shift)).id;
      if (workshift) {
        this.dbService.updateById<CalendarWorkshift>(CALENDAR_WORKSHIFT.name, workshift.id, {
          workshiftName: workshiftPayload.workshiftName,
          shiftId: shiftTimePeriodId,
        });
        const breaks: ICalendarTimePeriod[] = workshiftPayload.breaks;
        await this.updateCalendarBreaks(workshift.id, breaks);
        res.status(201).json({ message: 'workshift updated succesfully' });
      }
    } catch (error) {
      next(error);
    }
  };

  public deleteWorkShift = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const workshiftId = Number(req.params.id);
      const existingWorkshift: CalendarWorkshift = await this.dbService
        .findById<CalendarWorkshift>(CALENDAR_WORKSHIFT.name, workshiftId)
        .then((workshift: CalendarWorkshift) => workshift);
      if (existingWorkshift) {
        const existingBreaks: CalendarBreakTime[] = await this.dbService
          .findByAttribute<CalendarBreakTime>(CALENDAR_BREAKTIME.name, {})
          .then((breaks: CalendarBreakTime[]) => breaks);
        const breakIds: number[] = existingBreaks.map((existingBreak: CalendarBreakTime) => existingBreak.breakId);
        breakIds.forEach(async (val: number, ind: number) => {
          await this.dbService.deleteByCondition<CalendarBreakTime>(CALENDAR_BREAKTIME.name, { workshiftId: existingWorkshift.id, breakId: val });
        });
        await this.dbService.delete<CalendarWorkshift>(CALENDAR_WORKSHIFT.name, workshiftId);
        res.status(201).json({ message: 'workshift of id ' + workshiftId + ' has been deleted succesfully' });
      }
    } catch (error) {
      next(error);
    }
  };

  public getCalendarWorkshifts = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const workshifts: CalendarWorkshift[] = await this.dbService
        .findByAttribute<CalendarWorkshift>(CALENDAR_WORKSHIFT.name, { businessId: req.params.id })
        .then((workshifts: CalendarWorkshift[]) => workshifts);
      const workshiftsObjects: IDefaultWorkshiftObject[] = [];
      if (workshifts.length !== 0) {
        for (let i = 0; i < workshifts.length; i++) {
          const wokshiftObject: IDefaultWorkshiftObject = {
            workshiftId: workshifts[i].id,
            workshiftName: workshifts[i].workshiftName,
            shift: { startTime: null, endTime: null },
            breaks: [],
          };
          const shiftTimePeriod: CalendarTimePeriod = await this.dbService
            .findById<CalendarTimePeriod>(CALENDAR_TIMEPERIOD.name, workshifts[i].shiftId)
            .then((timeperiod: CalendarTimePeriod) => timeperiod);
          wokshiftObject.shift.startTime = shiftTimePeriod.startTime;
          wokshiftObject.shift.endTime = shiftTimePeriod.endTime;
          const breaks: CalendarBreakTime[] = await this.dbService
            .findByAttribute<CalendarBreakTime>(CALENDAR_BREAKTIME.name, {
              workshiftId: workshifts[i].id,
            })
            .then((breaks: CalendarBreakTime[]) => breaks);
          for (let i = 0; i < breaks.length; i++) {
            const breakTimePeriod: CalendarTimePeriod = await this.dbService
              .findById<CalendarTimePeriod>(CALENDAR_TIMEPERIOD.name, breaks[i].breakId)
              .then((timeperiod: CalendarTimePeriod) => timeperiod);
            wokshiftObject.breaks.push({ startTime: breakTimePeriod.startTime, endTime: breakTimePeriod.endTime });
          }
          workshiftsObjects.push(wokshiftObject);
        }
      }
      res.status(200).send({ workshifts: workshiftsObjects });
    } catch (error) {
      next(error);
    }
  };

  // calendar holidays
  public getCalendarHolidays2 = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const businessId: number = UserInfoService.getUser().businessId;
      const holidayIds: number[] = await this.dbService
        .findByAttribute<BusinessHoliday>(BUSINESS_HOLIDAY.name, { businessId })
        .then((holidays: BusinessHoliday[]) => holidays.map((holiday: BusinessHoliday) => holiday.holidayId));
      const calendarHolidays: CalendarHoliday[] = await this.dbService
        .findByCustomCondition(CALENDAR_HOLIDAY.name, { id: { in: holidayIds } })
        .then((holidays: CalendarHoliday[]) => holidays);

      res.status(200).json({ calendarHolidays });
    } catch (error) {
      next(error);
    }
  };

  public getCalendarHolidays = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const businessId: number = UserInfoService.getUser().businessId;
      const businessHolidayIds: number[] = await this.dbService
        .findByAttribute<BusinessHoliday>(BUSINESS_HOLIDAY.name, { businessId })
        .then((holidays: BusinessHoliday[]): number[] => holidays.map((holiday: BusinessHoliday): number => holiday.holidayId));
      const calendarHolidays: CalendarHoliday[] = await this.dbService
        .findAll<CalendarHoliday>(CALENDAR_HOLIDAY.name)
        .then((holidays: CalendarHoliday[]) => holidays);
      const locationIds: number[] = [];
      const holidaysResponse: { [locationId: number]: CalendarHoliday[] } = {};
      for (let i = 0; i < calendarHolidays.length; i++) {
        const locationId: number = calendarHolidays[i].locationId;
        if (locationIds.includes(locationId)) {
          holidaysResponse[locationId].push(calendarHolidays[i]);
        } else {
          holidaysResponse[locationId] = [calendarHolidays[i]];
          locationIds.push(locationId);
        }
      }
      res.status(200).json({ businessHolidayIds, allHolidays: holidaysResponse });
    } catch (error) {
      next(error);
    }
  };

  public postCalendarHolidays = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const businessId: number = UserInfoService.getUser().businessId;
      const calendarHolidaysPayload: ICalendarHolidaysPayload = req.body;
      let holidayIds: number[] = calendarHolidaysPayload.holidaysIds;

      const existingBusinessHolidays: BusinessHoliday[] = await this.dbService
        .findByAttribute<BusinessHoliday>(BUSINESS_HOLIDAY.name, {
          businessId,
        })
        .then((holiday: BusinessHoliday[]) => holiday);
      const existingHolidayIds: number[] = [...existingBusinessHolidays].map((holiday: BusinessHoliday) => holiday.holidayId);

      /** check if given holiday ids in payload belong to correct location */
      console.log('calendarHolidaysPayload', calendarHolidaysPayload);
      async () => {
        for (let i = 0; i < holidayIds.length; i++) {
          console.log(i);
          await this.dbService.findById<CalendarHoliday>(CALENDAR_HOLIDAY.name, holidayIds[i]).then((holiday: CalendarHoliday) => {
            if (holiday.locationId !== calendarHolidaysPayload.locationId) {
              throw new HttpException(409, 'holiday with id ' + holiday.id + ' does not belong to location ' + calendarHolidaysPayload.locationId);
            } else if (holiday.holidayType === EHolidayType.Mandatory) {
              holidayIds = holidayIds.filter((holidayId: number) => holiday.id !== holidayId);
            }
          });
        }
      };

      for (let i = 0; i < holidayIds.length; i++) {
        if (!existingHolidayIds.includes(holidayIds[i])) {
          await this.dbService.create<BusinessHoliday>(
            BUSINESS_HOLIDAY.name,
            { businessId, holidayId: holidayIds[i] },
            BUSINESS_HOLIDAY.uniqueAttributes,
          );
        }
      }

      await this.dbService.deleteByCustomCondition<BusinessHoliday>(BUSINESS_HOLIDAY.name, { businessId, NOT: { holidayId: { in: holidayIds } } });

      res.status(200).json({ message: 'holidays posted succesfully' });
    } catch (error) {
      next(error);
    }
  };

  //   calendar leaves
  public getCalendarLeaves = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const businessId: number = UserInfoService.getUser().businessId;
      const employeeProfiles: EmployeeProfile[] = await this.dbService
        .findByAttribute(EMPLOYEE_PROFILE.name, { businessId })
        .then((profiles: EmployeeProfile[]) => profiles);
      const calendarLeaves = await this.dbService
        .findByAttribute<CalendarLeaves>(CALENDAR_LEAVES.name, { businessId })
        .then((leaves: CalendarLeaves[]) => leaves);
      res.status(200).json({ employeeProfiles, calendarLeaves });
    } catch (error) {
      next(error);
    }
  };

  public createEmployeeProfile = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const employeeProfilePayload: IEmployeeProfilePayload = req.body;
      const businessId: number = UserInfoService.getUser().businessId;
      await this.dbService.create(
        EMPLOYEE_PROFILE.name,
        { name: employeeProfilePayload.name, description: employeeProfilePayload.description, businessId },
        EMPLOYEE_PROFILE.uniqueAttributes,
      );
      res.status(200).json({ message: 'employee profile created succesfully' });
    } catch (error) {
      next(error);
    }
  };

  public createOrUpdateCalenderLeaves = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const calenderLeavesPayload: ICalenderLeaves = req.body;
      const businessId = UserInfoService.getUser().businessId;
      const finalLeavesData = { ...calenderLeavesPayload, businessId };
      const existingCalenderLeaves: CalendarLeaves = await this.dbService
        .findByAttribute<CalendarLeaves>(CALENDAR_LEAVES.name, {
          businessId,
          year: calenderLeavesPayload.year,
          profileId: calenderLeavesPayload.profileId,
        })
        .then((leaves: CalendarLeaves[]) => leaves[0]);
      if (!existingCalenderLeaves) {
        await this.dbService.create<CalendarLeaves>(CALENDAR_LEAVES.name, finalLeavesData, CALENDAR_LEAVES.uniqueAttributes);
        res.status(200).send({ message: 'calendar leaves created succesfully' });
      } else {
        await this.dbService.update<CalendarLeaves>(
          CALENDAR_LEAVES.name,
          { businessId, profileId: calenderLeavesPayload.profileId, year: calenderLeavesPayload.year },
          finalLeavesData,
        );
        res.status(200).send({ message: 'calendar leaves updated succesfully' });
      }
    } catch (error) {
      next(error);
    }
  };
}
