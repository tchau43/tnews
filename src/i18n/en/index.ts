import { account } from '@/features/account/account/translation/account.en';
import { personalData } from '@/features/account/personal-data/translation/personal-data.en';
import { privacyPolicy } from '@/features/account/privacy-policy/translation/privacy-policy.en';
import { supportCenter } from '@/features/account/support-center/translation/support-center.en';
import { termAndConditions } from '@/features/account/termAndConditions/translation/termAndConditions.en';
import { auth } from '@/features/auth/translation/auth.en';
import { post } from '@/features/author/translation/post.en';
import { explore } from '@/features/explore/translations/explore.en';
import { home } from '@/features/home/translation/home.en';
import { newsdetails } from '@/features/news/translations/newsdetails.en';
import { publishers } from '@/features/publishers/translation/publishers.en';
import { saved } from '@/features/saved/translations/saved.en';
import { setupAccount } from '@/features/setup-account/translations/setup-account.en';
import { topic } from '@/features/topics/translation/topic.en';
import { leaveRequest } from '@/features/leave-request/translations/leave-request.en';
import { overtime } from '@/features/overtime/translations/overtime.en';
import { publisherDetail } from '@/features/author/translation/publisherDetail.en';
import { attendance } from '@/features/attendance/translation/attendance.en';

export const en = {
  common: {
    goBackHint: 'Go back to the previous screen',
    appName: 'Teaser News',
    ok: 'OK',
    cancel: 'Cancel',
    required: 'This field is required',
    yes: 'Yes',
    no: 'No',
    close: 'Close',
    confirm: 'Confirm',
    save: 'Save',
    search: 'Search...',
    edit: 'Edit',
    delete: 'Delete',
    back: 'Back',
    next: 'Next',
    submit: 'Submit',
    signin: 'Sign In',
    createAccount: 'Create an Account',
    maybeLater: 'Maybe later',
    select: 'Select',
    continue: 'Continue',
    follow: 'Follow',
    following: 'Following',
    noResults: 'No results found',
    clear: 'Clear',
  },
  onboarding: {
    skip: 'Skip',
    continue: 'Continue',
    page1: {
      title: 'Welcome aboard, news enthusiast!',
      description:
        'Discover the latest stories and trusted updates tailored just for you. Stay informed anytime, anywhere.',
    },
    page2: {
      title: 'Read news with only one app, Morning!',
      description:
        'From politics to lifestyle, get access to official sources all in one place. No more switching between apps.',
    },
    page3: {
      title: 'Get ready to explore the world of news!',
      description:
        'Dive into reliable headlines and trending topics. With Teaser News, you’ll always stay ahead of the conversation.',
    },
  },
  getStarted: {
    title: 'Stay updated with just one tap on our platform.',
    description: 'From all over the world, you’ll never miss a lot.',
  },
  explore,
  home,
  screens: {
    search: 'Search',
    save: 'Save',
    home: 'Home',
    explore: 'Explore',
    notifications: 'Notifications',
    messages: 'Messages',
    settings: 'Settings',
    profile: 'Profile',
    personalData: 'Personal Data',
    accountSecurity: 'Account Security',
    deleteAccount: 'Delete Account',
    about: 'About',
    supportCenter: 'Support Center',
    privacyPolicy: 'Privacy & Policy',
    language: 'Language',
    pushNotification: 'Push Notifications',
    termsAndConditions: 'Terms and Conditions',
    request: 'Request',
  },
  account,
  personalData,
  privacyPolicy,
  supportCenter,
  termAndConditions,
  language: {
    title: 'Suggested Languages',
    languages: {
      en: {
        name: 'English',
        nativeName: 'English',
      },
      vi: {
        name: 'Vietnamese',
        nativeName: 'Tiếng Việt (Vietnamese)',
      },
    },
    placeholders: {
      fullName: 'Enter your full name',
      phoneNumber: 'Enter your phone number',
      email: 'Enter your email',
      dateOfBirth: 'Select date of birth',
    },
    actions: {
      saveChanges: 'Save Changes',
    },
  },
  topic,
  setupAccount,
  newsdetails,
  saved,
  auth,
  publisherDetail,
  publishers,
  timeSince: {
    justNow: 'Just now',
    second_one: '{{count}} second ago',
    second_other: '{{count}} seconds ago',
    minute_one: '{{count}} minute ago',
    minute_other: '{{count}} minutes ago',
    hour_one: '{{count}} hour ago',
    hour_other: '{{count}} hours ago',
    day_one: '{{count}} day ago',
    day_other: '{{count}} days ago',
  },
  post,
  leaveRequest,
  overtime,
  attendance
};

export default en;
