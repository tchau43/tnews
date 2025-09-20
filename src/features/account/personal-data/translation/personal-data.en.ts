export const personalData = {
  labels: {
    fullName: 'Full Name',
    phoneNumber: 'Phone Number',
    email: 'Email Address',
    dateOfBirth: 'Date of Birth',
    gender: 'Gender',
    selectGender: 'Select gender',
    selectDateOfBirth: 'Select Date of Birth',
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
  validation: {
    fullNameRequired: 'Full name is required',
    phoneNumberRequired: 'Phone number is required',
    phoneNumberInvalid: 'Phone number is invalid',
    phoneNumberTooShort: 'Phone number is too short (minimum 8 digits)',
    phoneNumberTooLong: 'Phone number is too long (maximum 15 digits)',
    emailRequired: 'Email is required',
    emailInvalid: 'Email is invalid',
  },
  options: {
    male: 'Male',
    female: 'Female',
    other: 'Other',
  },
  accessibility: {
    selectCountryCode: 'Select country code',
  },
  countryPicker: {
    searchPlaceholder: 'Search',
    noResultsFound: "Sorry we can't find your country :(",
  },
} as const;
