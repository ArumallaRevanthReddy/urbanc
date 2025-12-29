import { AuthRoute } from '@routes/auth.route';
import { CalendarRoute } from './calendar.route';
import { BusinessInformationRoute } from './businessInformation.route';
import { FinancialConfigRoute } from './financialConfiguration.route';
import { IndustryRoute } from './industry.route';
import { ProductBundleRoute } from './productBundle.route';

export const routes = [
  new AuthRoute(),
  new CalendarRoute(),
  new BusinessInformationRoute(),
  new FinancialConfigRoute(),
  new IndustryRoute(),
  new ProductBundleRoute(),
];
