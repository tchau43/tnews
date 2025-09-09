export const privacyPolicy = {
  title: 'Privacy Policy',
  introduction:
    'At {{appName}}, we value your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, and protect your data when you use our app.',
  sections: {
    informationWeCollect: {
      title: '1. Information We Collect',
      content:
        'We collect information you provide directly to us, such as when you create an account, use our services, or contact us for support.',
    },
    howWeUseInformation: {
      title: '2. How We Use Your Information',
      content:
        'We use your information to provide, maintain, and improve our services, communicate with you, and ensure the security of our platform.',
    },
    dataSharing: {
      title: '3. Data Sharing and Disclosure',
      content:
        'We do not sell your personal information. We may share information in certain limited circumstances as described in this policy.',
    },
    dataProtectionRights: {
      title: '4. Your Data Protection Rights',
      content:
        'You have the right to access, update, or delete your personal information. You may also request data portability or object to certain processing.',
    },
    contactUs: {
      title: '5. Contact Us',
      content:
        'If you have any questions about this Privacy Policy, please contact us through the app or at our support email.',
    },
  },
} as const;

export default privacyPolicy;
