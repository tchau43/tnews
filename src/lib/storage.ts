import { MMKV } from 'react-native-mmkv';

export const storage = new MMKV({
  id: 'teaser-news-storage',
  // encryptionKey: 'your-secret-encryption-key' // Tùy chọn mã hóa
});