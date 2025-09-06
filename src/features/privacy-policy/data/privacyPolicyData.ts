import type { TFunction } from 'i18next';
import type { PrivacyPolicyData } from '../types';

export const getPrivacyPolicyData = (
  t: TFunction<'privacyPolicy'>,
): PrivacyPolicyData => ({
  sections: [
    {
      id: '1',
      title: t('sections.informationWeCollect.title'),
      content: t('sections.informationWeCollect.content'),
    },
    {
      id: '2',
      title: t('sections.howWeUseInformation.title'),
      content: t('sections.howWeUseInformation.content'),
    },
    {
      id: '3',
      title: t('sections.dataSharing.title'),
      content: t('sections.dataSharing.content'),
    },
    {
      id: '4',
      title: t('sections.dataProtectionRights.title'),
      content: t('sections.dataProtectionRights.content'),
    },
    {
      id: '5',
      title: t('sections.dataSecurity.title'),
      content: t('sections.dataSecurity.content'),
    },
    {
      id: '6',
      title: t('sections.cookiesAndTracking.title'),
      content: t('sections.cookiesAndTracking.content'),
    },
    {
      id: '7',
      title: t('sections.thirdPartyServices.title'),
      content: t('sections.thirdPartyServices.content'),
    },
    {
      id: '8',
      title: t('sections.childrensPrivacy.title'),
      content: t('sections.childrensPrivacy.content'),
    },
    {
      id: '9',
      title: t('sections.changesToPolicy.title'),
      content: t('sections.changesToPolicy.content'),
    },
    {
      id: '10',
      title: t('sections.contactUs.title'),
      content: t('sections.contactUs.content'),
    },
  ],
});
