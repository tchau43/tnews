import { HistoryData } from '../types';

export const mockHistoryData: HistoryData = [
  {
    title: 'This month',
    items: [
      {
        id: '1',
        date: '12/06/2025',
        time: '-',
        type: 'leave_request',
        status: 'all_day',
      },
      {
        id: '2',
        date: '12/06/2025',
        time: '09:34 AM - 06:20 PM',
        type: 'other',
        status: null,
      },
      {
        id: '3',
        date: '12/06/2025',
        time: '02:00 PM - 06:20 PM',
        type: 'leave_request',
        status: 'morning',
      },
    ],
  },
  {
    title: 'May, 2025',
    items: [
      {
        id: '4',
        date: '12/06/2025',
        time: '-',
        type: 'leave_request',
        status: 'all_day',
      },
      {
        id: '5',
        date: '12/06/2025',
        time: '09:34 AM - 06:20 PM',
        type: 'other',
        status: null,
      },
      {
        id: '6',
        date: '12/06/2025',
        time: '09:34 AM - 06:20 PM',
        type: 'other',
        status: null,
      },
      {
        id: '7',
        date: '12/06/2025',
        time: '09:34 AM - 06:20 PM',
        type: 'leave_request',
        status: 'afternoon',
      },
      {
        id: '8',
        date: '12/06/2025',
        time: '09:34 AM - 06:20 PM',
        type: 'other',
        status: null,
      },
    ],
  },
];
