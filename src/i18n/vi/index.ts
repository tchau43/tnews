import { supportCenter } from '@/features/account/support-center/translation/support-center.vi';
import { personalData } from '@/features/account/personal-data/translation/personal-data.vi';
import { account } from '@/features/account/account/translation/account.vi';
import { privacyPolicy } from '@/features/account/privacy-policy/translation/privacy-policy.vi';
import { termAndConditions } from '@/features/account/termAndConditions/translation/termAndConditions.vi';
import { explore } from '@/features/explore/translations/explore.vi';
import { overtime } from '@/features/overtime/translations/overtime.vi';
import { publishers } from '@/features/publishers/translation/publishers.vi';
import { publisherDetail } from '@/features/author/translation/publisherDetail.vi';
import { post } from '@/features/author/translation/post.vi';

export const vi = {
  common: {
    goBackHint: 'Quay lại màn hình trước',
    appName: '',
    ok: 'OK',
    cancel: 'Hủy',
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
    select: 'Chọn',
    follow: 'Theo dõi',
    following: 'Đang theo dõi',
  },
  screens: {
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
  overtime: overtime,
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
  publishers,
  publisherDetail,
  post,
};
