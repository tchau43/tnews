import { home } from '@/features/home/translation/home.en';

import { auth } from '@/features/auth/translation/auth.en';
import { explore } from '@/features/explore/translations/explore.en';
import { newsdetails } from '@/features/news/translations/newsdetails.en';
import { saved } from '@/features/saved/translations/saved.en';
import { setupAccount } from '@/features/setup-account/translations/setup-account.en';
import { topic } from '@/features/topics/translation/topic.en';

export const en = {
  common: {
    appName: 'Teaser News',
    ok: 'OK',
    cancel: 'Cancel',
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
  },
  onboarding: {
    skip: 'Skip',
    continue: 'Continue',
    page1: {
      title: 'Welcome aboard, news enthusiast!',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    },
    page2: {
      title: 'Read news with only one app, Morning!',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    },
    page3: {
      title: 'Get ready to explore the world of news!',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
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
    home: 'Home',
    save: 'Save',
    explore: 'Explore',
    profile: 'Profile',
    personalData: 'Personal Data',
    accountSecurity: 'Account Security',
    deleteAccount: 'Delete Account',
    about: 'About',
    supportCenter: 'Support Center',
    privacyPolicy: 'Privacy & Policy',
    language: 'Language',
    pushNotification: 'Push Notifications',
  },
  profile: {
    sections: {
      personalInfo: 'Personal Info',
      about: 'About',
      general: 'General',
    },
    items: {
      personalData: 'Personal Data',
      accountSecurity: 'Account Security',
      supportCenter: 'Support Center',
      privacyPolicy: 'Privacy & Policy',
      aboutApp: 'About App',
      language: 'Language',
      pushNotification: 'Push Notifications',
      clearCache: 'Clear Cache',
      deleteAccount: 'Delete Account',
      cacheSize: '{{size}} MB',
    },
    logout: 'Logout',
    deleteAccount: {
      title: 'Delete Account',
      subTitle:
        'If you need to delete an account and you’re prompted to provide a reason.',
      deleteReasons: {
        noLongerUsing: 'No longer using the service/platform',
        foundABetter: 'Found a better alternative',
        privacyConcerns: 'Privacy concerns',
        tooManyEmailNoti: 'Too many emails/notifications',
        difficultyNavigating: 'Difficulty navigating the platform',
        securityConcerns: 'Account security concerns',
        personalReasons: 'Personal reasons',
        other: 'Other',
      },
      deleteAccount: 'Delete Account',
      otherReasonPlaceholder: 'Write a message here',
      areYouSure: 'Are you sure?',
      warning: 'Deleting your account is permanent and cannot be undone',
      keepAccount: 'Keep Account',
      delete: 'Delete',
    },
  },
  personalData: {
    labels: {
      fullName: 'Full Name',
      phoneNumber: 'Phone Number',
      email: 'Email Address',
      dateOfBirth: 'Date of Birth',
      gender: 'Gender',
      selectGender: 'Select gender',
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
};

export default en;
