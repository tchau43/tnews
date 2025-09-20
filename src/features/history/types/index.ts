export interface HistoryItem {
  id: string;
  date: string; // Format: "12/06/2025"
  time: string; // Format: "09:34 AM - 06:20 PM" or "-"
  type: 'leave_request' | 'other';
  status: 'all_day' | 'morning' | 'afternoon' | 'evening' | null;
}

export interface HistorySection {
  title: string; // "This month" or "May, 2025"
  items: HistoryItem[];
}

export type HistoryData = HistorySection[];
