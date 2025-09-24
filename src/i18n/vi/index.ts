import { account } from '@/features/account/account/translation/account.vi';
import { personalData } from '@/features/account/personal-data/translation/personal-data.vi';
import { privacyPolicy } from '@/features/account/privacy-policy/translation/privacy-policy.vi';
import { supportCenter } from '@/features/account/support-center/translation/support-center.vi';
import { termAndConditions } from '@/features/account/termAndConditions/translation/termAndConditions.vi';
import { attendance } from '@/features/attendance/translation/attendance.vi';
import { auth } from '@/features/auth/translation/auth.vi';
import { post } from '@/features/author/translation/post.vi';
import { publisherDetail } from '@/features/author/translation/publisherDetail.vi';
import { explore } from '@/features/explore/translations/explore.vi';
import { home } from '@/features/home/translation/home.vi';
import { newsdetails } from '@/features/news/translations/newsdetails.vi';
import { publishers } from '@/features/publishers/translation/publishers.vi';
import { saved } from '@/features/saved/translations/saved.vi';
import { overtime } from '@/features/overtime/translations/overtime.vi';

export const vi = {
  common: {
    goBackHint: 'Quay lại màn hình trước',
    appName: 'Teaser News',
    ok: 'OK',
    cancel: 'Hủy',
    required: 'Trường này là bắt buộc',
    yes: 'Có',
    no: 'Không',
    close: 'Đóng',
    confirm: 'Xác nhận',
    save: 'Lưu',
    search: 'Tìm kiếm...',
    edit: 'Chỉnh sửa',
    delete: 'Xóa',
    back: 'Quay lại',
    next: 'Tiếp theo',
    submit: 'Gửi',
    signin: 'Đăng nhập',
    createAccount: 'Tạo tài khoản',
    maybeLater: 'Để sau',
    select: 'Chọn',
    follow: 'Theo dõi',
    following: 'Đang theo dõi',
    noResults: 'Không tìm thấy kết quả',
    clear: 'Xóa',
  },
  screens: {
    save: 'Đã lưu',
    home: 'Trang chủ',
    explore: 'Khám phá',
    notifications: 'Thông báo',
    messages: 'Tin nhắn',
    settings: 'Cài đặt',
    profile: 'Hồ sơ',
    personalData: 'Dữ liệu cá nhân',
    accountSecurity: 'Bảo mật tài khoản',
    deleteAccount: 'Xóa tài khoản',
    about: 'Giới thiệu',
    supportCenter: 'Trung tâm hỗ trợ',
    privacyPolicy: 'Chính sách bảo mật',
    language: 'Ngôn ngữ',
    pushNotification: 'Thông báo đẩy',
    termsAndConditions: 'Điều khoản và điều kiện',
  },
  account,
  personalData,
  privacyPolicy,
  supportCenter,
  termAndConditions,
  getStarted: {
    title: 'Cập nhật tin tức chỉ với một lần chạm trên nền tảng của chúng tôi.',
    description:
      'Tin tức từ khắp nơi trên thế giới, bạn sẽ không bỏ lỡ điều gì.',
  },
  language: {
    title: 'Ngôn ngữ được đề xuất',
    languages: {
      en: {
        name: 'English',
        nativeName: 'English',
      },
      vi: {
        name: 'Vietnamese',
        nativeName: 'Tiếng Việt',
      },
    },
  },
  explore,
  attendance,
  publishers,
  publisherDetail,
  post,
  newsdetails,
  saved,
  auth,
  home,
  timeSince: {
    justNow: 'Bây giờ',
    second_one: '{{count}} giây trước',
    second_other: '{{count}} giây trước',
    minute_one: '{{count}} phút trước',
    minute_other: '{{count}} phút trước',
    hour_one: '{{count}} giờ trước',
    hour_other: '{{count}} giờ trước',
    day_one: '{{count}} ngày trước',
    day_other: '{{count}} ngày trước',
  },
  overtime,
};
