import { PrivacyPolicyData } from '../types';

export const getPrivacyPolicyData = (
  t: (key: string) => string,
): PrivacyPolicyData => ({
  sections: [
    {
      id: '1',
      title: t('sections.informationWeCollect.title' as any),
      content: t('sections.informationWeCollect.content' as any),
    },
    {
      id: '2',
      title: t('sections.howWeUseInformation.title' as any),
      content: t('sections.howWeUseInformation.content' as any),
    },
    {
      id: '3',
      title: t('sections.dataSharing.title' as any),
      content: t('sections.dataSharing.content' as any),
    },
    {
      id: '4',
      title: t('sections.dataProtectionRights.title' as any),
      content: t('sections.dataProtectionRights.content' as any),
    },
    {
      id: '5',
      title: t('sections.dataSecurity.title' as any),
      content: t('sections.dataSecurity.content' as any),
    },
    {
      id: '6',
      title: t('sections.cookiesAndTracking.title' as any),
      content: t('sections.cookiesAndTracking.content' as any),
    },
    {
      id: '7',
      title: t('sections.thirdPartyServices.title' as any),
      content: t('sections.thirdPartyServices.content' as any),
    },
    {
      id: '8',
      title: t('sections.childrensPrivacy.title' as any),
      content: t('sections.childrensPrivacy.content' as any),
    },
    {
      id: '9',
      title: t('sections.changesToPolicy.title' as any),
      content: t('sections.changesToPolicy.content' as any),
    },
    {
      id: '10',
      title: t('sections.contactUs.title' as any),
      content: t('sections.contactUs.content' as any),
    },
  ],
});
