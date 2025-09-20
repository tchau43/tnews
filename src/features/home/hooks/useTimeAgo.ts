import dayjs from 'dayjs';
import { useTranslation } from 'react-i18next';

export const useTimeAgo = () => {
  const { t } = useTranslation('home');

  const timeAgo = (timestamp: string | number | Date | undefined): string => {
    if (!timestamp) return t('justNow');
    
    const now = dayjs();
    const time = dayjs(timestamp);
    if (!time.isValid()) return t('justNow');

    const diff = now.diff(time, 'second');
    const diffDays = Math.floor(diff / 86400);
    const diffWeeks = Math.floor(diffDays / 7);
    const diffMonths = Math.floor(diffDays / 30);
    const diffYears = Math.floor(diffDays / 365);

    if (diffYears > 0) {
      return diffYears === 1 
        ? `1 ${t('yearAgo')}` 
        : `${diffYears} ${t('yearsAgo')}`;
    }
    if (diffMonths > 0) {
      return diffMonths === 1 
        ? `1 ${t('monthAgo')}` 
        : `${diffMonths} ${t('monthsAgo')}`;
    }
    if (diffWeeks > 0) {
      return diffWeeks === 1 
        ? `1 ${t('weekAgo')}` 
        : `${diffWeeks} ${t('weeksAgo')}`;
    }
    if (diffDays > 0) {
      return diffDays === 1 
        ? `1 ${t('dayAgo')}` 
        : `${diffDays} ${t('daysAgo')}`;
    }

    return t('justNow');
  };

  return timeAgo;
};