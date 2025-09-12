import * as SecureStore from 'expo-secure-store';
import * as Crypto from 'expo-crypto';

const SECURE_KEY = 'mmkv.encryptionKey';

function bytesToHex(bytes: Uint8Array) {
  return Array.from(bytes)
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function getOrCreateMMKVKey(): Promise<string> {
  let key = await SecureStore.getItemAsync(SECURE_KEY);
  if (key && !/^[0-9a-f]{64}$/i.test(key)) {
    await SecureStore.deleteItemAsync(SECURE_KEY);
    key = null as any;
  }
  if (!key) {
    const bytes = await Crypto.getRandomBytesAsync(32); 
    key = bytesToHex(bytes); 
    await SecureStore.setItemAsync(SECURE_KEY, key, {
      keychainService: 'com.teaser-news.mmkv', 
      requireAuthentication: false, 
    });
  }
  return key;
}
