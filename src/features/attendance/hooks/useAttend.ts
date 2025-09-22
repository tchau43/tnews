import { useCallback, useEffect, useMemo, useState } from 'react';
import dayjs from 'dayjs';
import 'dayjs/locale/vi';
import { useTranslation } from 'react-i18next';
import { formatHm, workedDurationExcludingLunch } from '@/utils/time';
import { useCheckAction } from '@/features/attendance/hooks/useCheckAction';
import type { CheckActionMode } from '@/features/attendance/hooks/useCheckAction';
import { useTodayAttendance } from '@/features/attendance/hooks/useGetTodayAttendance';
import { useAuth } from '@/features/auth/hooks/useAuth';

export const useAttendance = () => {
  const [now, setNow] = useState(new Date());
  const { user } = useAuth();
  const { t, i18n } = useTranslation('attendance');

  useEffect(() => {
    dayjs.locale(i18n.language.startsWith('vi') ? 'vi' : 'en');
  }, [i18n.language]);

  const formatDate = useMemo(() => {
    if (i18n.language.startsWith('vi')) {
      const formatted = dayjs(now).format('dddd, [ngày] DD [tháng] M, YYYY');
      return formatted.replace('thứ', 'Thứ');
    } else {
      return dayjs(now).format('dddd, MMMM-DD, YYYY');
    }
  }, [now, i18n.language]);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const { data } = useTodayAttendance();
  const checkIn = data?.checkIn ?? null;
  const checkOut = data?.checkOut ?? null;

  const getNow = useCallback(() => new Date(), []);
  const {
    onPress,
    isSubmitting,
    showPopup,
    setShowPopup,
    forceCheckout,
    error,
    clearError,
  } = useCheckAction({
    getNow,
    manual: true,
    checkInIso: checkIn,
    invalidateKey: ['attendance', 'current'],
  });

  const hour = now.getHours();
  const hasCheckedOut = !!checkOut;

  const workedMsNow = useMemo(
    () => (checkIn ? workedDurationExcludingLunch(checkIn, now) : 0),
    [checkIn, now],
  );

  const titleByTime = useMemo(() => {
    if (hour < 12) return t('goodMorning');
    if (hour < 18) return t('goodAfternoon');
    return t('goodEvening');
  }, [hour, t]);

  const fromHasValue = !!checkIn;
  const fromText = fromHasValue
    ? dayjs(checkIn!).format('hh:mm A')
    : t('inTime');

  const toHasValue = !!checkOut;
  const toDisplayText = toHasValue
    ? dayjs(checkOut!).format('hh:mm A')
    : t('outTime');

  const centerImageSource = useMemo(() => {
    if (!checkIn || hasCheckedOut) {
      return t('checkInButton');
    }
    return t('checkOutButton');
  }, [checkIn, hasCheckedOut, t]);

  const centerMode: CheckActionMode = useMemo(() => {
    if (!checkIn || hasCheckedOut) {
      return 'checkin';
    }
    return 'checkout';
  }, [checkIn, hasCheckedOut]);

  const pressHandler = useCallback(() => {
    onPress(centerMode);
  }, [onPress, centerMode]);

  const modalContent = useMemo(
    () => ({
      visible: showPopup,
      onClose: () => setShowPopup(false),
      onContinue: () => setShowPopup(false),
      onForceCheckout: forceCheckout,
      workedTime: formatHm(workedMsNow),
      isSubmitting,
    }),
    [showPopup, setShowPopup, forceCheckout, workedMsNow, isSubmitting],
  );

  // Error modal content
  const errorModalContent = useMemo(
    () => ({
      visible: !!error,
      onClose: clearError,
      message: error || '',
    }),
    [error, clearError],
  );

  return {
    now,
    titleByTime,
    formatDate,
    userName: user?.name,

    fromText,
    fromHasValue,
    toDisplayText,
    toHasValue,

    centerImageSource,
    pressHandler,
    isSubmitting,

    modalContent,
    errorModalContent,

    t,
  };
};
