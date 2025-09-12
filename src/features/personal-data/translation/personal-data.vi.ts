export const personalData = {
  labels: {
    fullName: 'Họ và tên',
    phoneNumber: 'Số điện thoại',
    email: 'Địa chỉ email',
    dateOfBirth: 'Ngày sinh',
    gender: 'Giới tính',
    selectGender: 'Chọn giới tính',
    selectDateOfBirth: 'Chọn ngày sinh',
  },
  placeholders: {
    fullName: 'Nhập họ và tên của bạn',
    phoneNumber: 'Nhập số điện thoại của bạn',
    email: 'Nhập email của bạn',
    dateOfBirth: 'Chọn ngày sinh',
  },
  actions: {
    saveChanges: 'Lưu thay đổi',
  },
  options: {
    male: 'Nam',
    female: 'Nữ',
    other: 'Khác',
  },
  accessibility: {
    selectCountryCode: 'Chọn mã quốc gia',
  },
  countryPicker: {
    searchPlaceholder: 'Tìm kiếm quốc gia của bạn',
    noResultsFound: 'Xin lỗi, chúng tôi không thể tìm thấy quốc gia của bạn :(',
  },
} as const;
