import apiManager, { unwrap } from '@/managers/APIManager';

export async function testHealth() {
  try {
    const res = await apiManager.get<{ status: string; info: any }>('/health');
    console.log('Health:', res.response?.data);
  } catch (err) {
    console.error('Health API error:', err);
  }
}
