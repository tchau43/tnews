# CountryPickerSheet Component

## Tổng quan

`CountryPickerSheet` là một component sử dụng `forwardRef` để tạo một bottom
sheet cho phép user chọn quốc gia. Component này sử dụng lại `BottomSheet`
component và tích hợp `BottomSheetTextInput` để có trải nghiệm keyboard tốt hơn.

## Các thay đổi chính

### 1. Import BottomSheetTextInput

```tsx
import { BottomSheetTextInput } from '@gorhom/bottom-sheet';
```

- Thay thế `TextField` bằng `BottomSheetTextInput` để có keyboard handling tốt
  hơn
- `BottomSheetTextInput` được tối ưu hóa để hoạt động tốt với bottom sheet

### 2. Sử dụng forwardRef

```tsx
const CountryPickerSheet = forwardRef<
  CountryPickerSheetRef, // Type của ref
  CountryPickerSheetProps // Type của props
>(({ onSelect, title, onClose }, ref) => {
  // Component logic
});
```

**Lợi ích:**

- Component cha có thể điều khiển CountryPickerSheet thông qua ref
- Type-safe với TypeScript
- API đơn giản và nhất quán

### 3. useImperativeHandle

```tsx
useImperativeHandle(ref, () => ({
  open: () => bottomSheetRef.current?.present(),
  close: () => bottomSheetRef.current?.close(),
}));
```

**Mục đích:**

- Expose các method `open()` và `close()` cho component cha
- Encapsulation: chỉ expose những method cần thiết
- Điều khiển BottomSheet bên trong thông qua `bottomSheetRef`

### 4. Cấu trúc component mới

```tsx
<BottomSheet ref={bottomSheetRef} onDismiss={...}>
  {/* Search input header */}
  <Box backgroundColor={colors.card}>
    <Box px={16} pt={12} pb={12}>
      <Box flexDirection='row' alignItems='center' ...>
        <Search01 ... />
        <BottomSheetTextInput ... />
      </Box>
    </Box>
  </Box>

  {/* Countries list */}
  <FlatList
    data={filteredCountries}
    renderItem={renderCountryItem}
    ...
  />
</BottomSheet>
```

**Thay đổi:**

- Sử dụng `children` prop thay vì `contentMode='flatlist'`
- Tách riêng search input và FlatList
- Sử dụng `BottomSheetTextInput` thay vì `TextField`

## Cách sử dụng

### 1. Import và tạo ref

```tsx
import CountryPickerSheet, {
  type CountryPickerSheetRef,
} from './CountryPickerSheet';

const countryPickerRef = useRef<CountryPickerSheetRef>(null);
```

### 2. Mở bottom sheet

```tsx
const openCountryPicker = () => {
  countryPickerRef.current?.open();
};
```

### 3. Xử lý callback

```tsx
const handleCountrySelect = (country: {
  dial_code: string;
  flag: string;
  code: string;
}) => {
  console.log('Selected country:', country);
};
```

### 4. Render component

```tsx
<CountryPickerSheet
  ref={countryPickerRef}
  onSelect={handleCountrySelect}
  onClose={() => console.log('Closed')}
  title='Select Country'
/>
```

## Lợi ích của việc sử dụng forwardRef

### 1. **Encapsulation**

- Component con kiểm soát hoàn toàn implementation
- Component cha chỉ có thể gọi những method được expose

### 2. **Type Safety**

- TypeScript đảm bảo chỉ gọi method tồn tại
- Autocomplete hoạt động chính xác

### 3. **Reusability**

- Component có thể sử dụng ở nhiều nơi
- API nhất quán và dễ hiểu

### 4. **Performance**

- Không cần re-render khi state thay đổi
- Direct method call thay vì prop drilling

## So sánh với cách cũ

### ❌ Cách cũ (Props callback)

```tsx
<CountryPickerSheet
  onPresent={() => {}}
  onDismiss={() => {}}
  onSelect={() => {}}
/>
```

### ✅ Cách mới (forwardRef)

```tsx
<CountryPickerSheet ref={countryPickerRef} onSelect={handleSelect} />;
countryPickerRef.current?.open();
```

## Kết luận

Việc sử dụng `forwardRef` trong `CountryPickerSheet` giúp:

- Tạo API đơn giản và type-safe
- Tăng tính tái sử dụng của component
- Cải thiện trải nghiệm developer
- Tối ưu hóa performance
