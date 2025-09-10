# OT Request Feature - Unified Architecture

## 🎯 Tổng quan

Đây là implementation hiện đại của tính năng OT Request sử dụng kiến trúc thống
nhất với các component có thể tái sử dụng.

## 🏗️ Kiến trúc

### 1. **Trang chính thống nhất**: `otRequestHistory.tsx`

- Quản lý tất cả 3 trạng thái (pending, approved, rejected) trong một trang duy
  nhất
- Sử dụng tab navigation để chuyển đổi mượt mà giữa các trạng thái
- Hiệu suất cao với state management tối ưu

### 2. **Component có thể tái sử dụng**:

#### `OTRequestItem.tsx`

- Component thống nhất cho tất cả các loại OT request
- Tự động điều chỉnh giao diện dựa trên status:
  - **Pending**: Hiển thị nút Edit/Delete, viền cam
  - **Approved**: Hiển thị badge xanh, thông tin người duyệt
  - **Rejected**: Hiển thị badge đỏ, thông tin người từ chối

#### `StatusTabBar.tsx`

- Tab navigation với số lượng items trong mỗi tab
- Animation mượt mà khi chuyển đổi
- Responsive design

#### `OTHeader.tsx`

- Header có thể tùy chỉnh với back button
- Hỗ trợ right element (action buttons)

#### `TimeFilter.tsx`

- Filter theo thời gian (This month, v.v.)
- Có thể mở rộng để hỗ trợ nhiều khoảng thời gian

#### `LoadingPlaceholder.tsx`

- Skeleton loading với animation
- Cải thiện UX khi tải dữ liệu

### 3. **State Management**: `useOTRequests.ts`

- Custom hook quản lý toàn bộ logic OT requests
- Hỗ trợ loading states, error handling
- API integration ready
- Statistics và filtering

## 🚀 Cách sử dụng

### Import trang chính:

```typescript
import OTRequestHistoryScreen from '@/app/(internal)/overtime/otRequestHistory';
```

### Sử dụng components riêng lẻ:

```typescript
import {
  OTRequestItem,
  StatusTabBar,
  OTHeader,
  LoadingPlaceholder,
} from '@/features/overtime/components';

// Sử dụng hook
import { useOTRequests } from '@/features/overtime/hooks/useOTRequests';
```

### Ví dụ sử dụng hook:

```typescript
const MyComponent = () => {
  const {
    requests,
    selectedStatus,
    handleStatusChange,
    getStatusStats,
    loading
  } = useOTRequests({ initialStatus: 'pending' });

  return (
    <StatusTabBar
      selectedStatus={selectedStatus}
      onStatusChange={handleStatusChange}
      statusCounts={getStatusStats()}
    />
  );
};
```

## ✨ Tính năng nổi bật

### 1. **Code Reusability**

- Một component `OTRequestItem` xử lý tất cả cases
- Logic chung được chia sẻ thông qua hook
- Easy maintenance và updates

### 2. **Performance Optimization**

- Lazy loading và skeleton UI
- Optimized re-renders
- Efficient state management

### 3. **User Experience**

- Smooth transitions giữa tabs
- Pull-to-refresh
- Loading states
- Empty states với meaningful messages

### 4. **Developer Experience**

- TypeScript support
- Clear component interfaces
- Modular architecture
- Easy to test và extend

## 🔧 Customization

### Thay đổi màu sắc status:

```typescript
// Trong OTRequestItem.tsx
const getStatusConfig = status => {
  switch (status) {
    case 'pending':
      return { indicatorColor: '#YOUR_COLOR' };
    // ...
  }
};
```

### Thêm status mới:

1. Update `OTStatus` type trong `types/index.ts`
2. Thêm config trong `getStatusConfig`
3. Update translations

### Tích hợp API:

```typescript
// Trong useOTRequests.ts
const fetchRequests = async () => {
  const response = await api.getOTRequests(filters);
  setRequests(response.data);
};
```

## 📱 Responsive Design

- Tự động điều chỉnh layout theo screen size
- Touch-friendly với appropriate hit areas
- Optimized cho cả iOS và Android

## 🧪 Testing

Components được design để dễ test:

```typescript
// Test component
<OTRequestItem
  item={mockOTRequest}
  onEdit={mockEditHandler}
  onDelete={mockDeleteHandler}
/>
```

## 📊 Performance Metrics

- **Bundle size**: Tối ưu với tree-shaking
- **Re-renders**: Minimized với proper memoization
- **Loading time**: Fast với skeleton loading
- **Memory usage**: Efficient với proper cleanup

## 🔄 Migration từ old structure

1. Replace import paths từ individual screens
2. Update navigation routes
3. Remove duplicate code
4. Test thoroughly

## 🎨 Design System Integration

Tất cả components tuân thủ design system hiện tại:

- Sử dụng theme colors
- Consistent spacing và typography
- Proper elevation và shadows
