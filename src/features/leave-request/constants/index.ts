import { leaveRequest } from '../translations/leave-request.en';
import { TimeFilter } from '../types';

export const TimeFilterTranslationKeyMap: Record<
  TimeFilter,
  keyof (typeof leaveRequest)['historyScreen']['timeFilters']
> = {
  [TimeFilter.THIS_MONTH]: 'thisMonth',
  [TimeFilter.LAST_MONTH]: 'lastMonth',
  [TimeFilter.LAST_THREE_MONTHS]: 'lastThreeMonths',
  [TimeFilter.THIS_YEAR]: 'thisYear',
};
