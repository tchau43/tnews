export const overtime = {
  // Screen Titles
  title: {
    createOTRequest: 'Tạo yêu cầu làm thêm giờ',
    editOTRequest: 'Chỉnh sửa yêu cầu làm thêm giờ',
    otRequestHistory: 'Lịch sử yêu cầu làm thêm giờ',
  },

  // Warning Message
  warning:
    'Form này gửi đến Teaser Fox. Không chia sẻ mật khẩu hoặc thông tin nhạy cảm',

  // Form Fields
  from: 'Từ',
  to: 'Đến',
  startTime: 'Giờ bắt đầu',
  endTime: 'Giờ kết thúc',
  reasonForOT: 'Lý do làm thêm giờ',

  // Placeholders
  datePlaceholder: 'DD/MM/YYYY',
  timePlaceholder: '--:-- --',
  reasonPlaceholder: 'Lý do yêu cầu này của bạn là gì?',

  // Buttons
  submit: 'Gửi',

  // Validation Messages
  errors: {
    fromRequired: 'Vui lòng chọn từ',
    toRequired: 'Vui lòng chọn đến',
    startTimeRequired: 'Vui lòng chọn giờ bắt đầu',
    endTimeRequired: 'Vui lòng chọn giờ kết thúc',
    endTimeInvalid: 'Giờ kết thúc phải sau giờ bắt đầu',
    reasonRequired: 'Vui lòng nhập lý do làm thêm giờ',
  },

  // Success/Error Messages
  submitSuccess: 'Yêu cầu làm thêm giờ đã được gửi thành công!',
  submitError: 'Có lỗi xảy ra khi gửi yêu cầu. Vui lòng thử lại.',

  // Status Filters
  pending: 'Đang chờ',
  approved: 'Đã duyệt',
  rejected: 'Từ chối',
  // History Item Fields
  time: 'Thời gian',
  reason: 'Lý do',
  noStartTime: 'Không có giờ bắt đầu',
  noEndTime: 'Không có giờ kết thúc',
  noReasonProvided: 'Không có lý do',

  // Character Counter
  characterCount: '{{count}}/200',

  // Common
  ok: 'OK',
  cancel: 'Hủy',

  // Approval/Rejection Info
  approvedBy: 'Được duyệt bởi',
  rejectedBy: 'Từ chối bởi',

  // Sample Reasons (từ hình ảnh)
  taskReason: 'Task: EH-6464, EH-6465, EH-6566',
  workFromHomeReason: 'Work from home do thời tiết',
  remoteMorningReason: 'Remote buổi sáng do đường đến công ty bị ngập',

  // Time Period Filter
  thisMonth: 'Tháng này',
  lastMonth: 'Tháng trước',
  lastThreeMonths: '3 tháng trước',
  thisYear: 'Năm nay',
  
  // Filter Actions
  reset: 'Đặt lại',
  apply: 'Áp dụng',

  // Success Modal
  submitSuccessHeader: 'Form đã được gửi thành công',
  submitSuccessContent: 'Thông tin của bạn đã được nhận.',
  viewSubmissionHistory: 'Xem lịch sử gửi yêu cầu',
  backToHome: 'Quay về trang chủ',
  cancelRequest: 'Hủy yêu cầu',

  // Empty states (History)
  emptyTitle: 'Không có yêu cầu {{status}}',
  emptyPendingSubtitle: 'Hiện bạn không có yêu cầu làm thêm giờ đang chờ.',
  emptyGenericSubtitle: 'Không tìm thấy yêu cầu làm thêm giờ {{status}} trong khoảng thời gian này.',

};
