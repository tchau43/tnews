import type { TFunction } from 'i18next';
import type { PrivacyPolicyData } from '../types';

export const getPrivacyPolicyData = (
  t: TFunction<'privacyPolicy'>,
): PrivacyPolicyData => {
  const sectionKeys = [
    'informationWeCollect',
    'howWeUseInformation',
    'dataSharing',
    'dataProtectionRights',
    'dataSecurity',
    'cookiesAndTracking',
    'thirdPartyServices',
    'childrensPrivacy',
    'changesToPolicy',
    'contactUs',
  ] as const;

  return {
    sections: sectionKeys.map((key, idx) => ({
      id: String(idx + 1),
      title: t(`sections.${key}.title`),
      content: t(`sections.${key}.content`),
    })),
  } as const satisfies PrivacyPolicyData;
};
