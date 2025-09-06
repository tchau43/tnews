import type { TFunction } from 'i18next';
import type { PrivacyPolicyData } from '../types';

// Use SECTION_KEYS declared at module scope for stability and reuse.
export const SECTION_KEYS = [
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

export type SectionKey = typeof SECTION_KEYS[number];

export const getPrivacyPolicyData = (
  t: TFunction<'privacyPolicy'>,
): PrivacyPolicyData => {
  return {
    sections: SECTION_KEYS.map((key) => ({
      id: key,
      title: t(`sections.${key}.title`),
      content: t(`sections.${key}.content`),
    })),
  } as const satisfies PrivacyPolicyData;
};
