import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/en';
import 'dayjs/locale/vi';
import i18n from '@/i18n/config';

dayjs.extend(relativeTime);
const normalizeLang = (lng?: string) => (lng ? lng.split('-')[0] : 'en');
dayjs.locale(normalizeLang(i18n?.language));

i18n?.on('languageChanged', (lng?: string) => {
  dayjs.locale(normalizeLang(lng));
});

export default dayjs;
