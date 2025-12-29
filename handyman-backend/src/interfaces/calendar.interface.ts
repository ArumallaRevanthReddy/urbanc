export interface ICalendarWorkshift {
  workshiftName: string;
  shift: ICalendarTimePeriod;
  breaks: ICalendarTimePeriod[];
  isRegularShift: boolean;
}

export interface ICalendarTimePeriod {
  startTime: string;
  endTime: string;
}

export interface ICalenderLeaves {
  year: number;
  profileId: number;
  annualLeave: number;
  sickLeave: number;
  bereavementLeave: number;
}

export interface IDefaultWorkshiftObject {
  workshiftId: number;
  workshiftName: string;
  shift: ICalendarTimePeriod;
  breaks: ICalendarTimePeriod[];
}

export interface IEmployeeProfilePayload {
  name: string;
  description: string;
}

export interface ICalendarHolidaysPayload {
  locationId: number;
  holidaysIds: number[];
}
