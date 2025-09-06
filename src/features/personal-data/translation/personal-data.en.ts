export const personalData = {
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
  options: {
    male: 'Male',
    female: 'Female',
  },
  accessibility: {
    selectCountryCode: 'Select country code',
  },
  countryPicker: {
    searchPlaceholder: 'Search your country',
    noResultsFound: 'Sorry we cant find your country :(',
  },
} as const;
