// Tạo type riêng cho project, chỉ cần 3 field bạn muốn
export type DefaultStackScreenOptions = {
  headerShown: boolean;
  animation: 'simple_push' | 'fade' | 'none'; // bạn có thể thêm enum khác nếu muốn
  animationDuration: number;
};

// Khai báo giá trị mặc định
export const defaultStackScreenOptions: DefaultStackScreenOptions = {
  headerShown: false,
  animation: 'simple_push',
  animationDuration: 300,
};
