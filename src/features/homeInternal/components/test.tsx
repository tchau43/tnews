// import { Box } from '@/components/common/Layout/Box';
// import { Text } from '@/components/common/Text/Text';
// import dayjs from 'dayjs';
// import React, { useMemo } from 'react';
// import { Image } from 'react-native';

// /**
//  * Bảng màu sử dụng xuyên suốt màn hình (giữ nguyên giao diện đã có)
//  */
// const COLORS = {
//   white: '#FFFFFF',
//   bg: '#FAFAFA',
//   textSubtle: '#8E8E93',
//   shadow: '#000000',
//   cardStroke: '#ECECEC',
//   orange: '#E86E1C',
//   orangeSoft: '#FFEFE5',
//   green: '#CDEFE0',
//   greenText: '#167A55',
//   pink: '#F5CCD4',
//   pinkText: '#9F2F47',
//   cyan: '#D6F2EE',
//   cyanText: '#137F71',
//   greyLight: '#F4F4F4',
//   greyPill: '#EFEFEF',
//   red: '#F44336',
// };

// /**
//  * Component duy nhất cho cả màn hình nội bộ
//  * - Không tách nhỏ component
//  * - Thêm comment tiếng Việt chi tiết theo từng khối giao diện
//  */
// const InternalScreen = () => {
//   // Chuỗi ngày cho thẻ "Today time"
//   const dateStr = useMemo(() => dayjs().format('DD MMMM, YYYY'), []);

//   return (
//     // Khung nền tổng của màn hình
//     <>
//       <Box flex={1} backgroundColor={COLORS.bg}>
//         {/* Khoảng đệm ngang + dưới cho toàn bộ nội dung */}
//         <Box px={16} pb={20}>
//           {/*
//           ===========================
//           1) HEADER (Avatar + Tên + Hashtag + Chuông thông báo)
//           ===========================
//         */}
//           <Box
//             flexDirection='row'
//             alignItems='center'
//             justifyContent='space-between'
//             mt={8}
//             mb={12}
//           >
//             {/* Cụm bên trái: Avatar + Thông tin tên, hashtag */}
//             <Box flexDirection='row' alignItems='center' gap={10}>
//               {/* Ảnh đại diện người dùng */}
//               <Image
//                 source={require('@/assets/images/Avatars.png')}
//                 style={{ width: 36, height: 36, borderRadius: 18 }}
//               />
//               <Box>
//                 {/* Tên người dùng */}
//                 <Text fontSize={16} fontWeight='semibold' color={'#111'}>
//                   ThaoMy
//                 </Text>
//                 {/* Hashtag/username phụ trợ */}
//                 <Text fontSize={12} color={COLORS.textSubtle}>
//                   #thaomy00
//                 </Text>
//               </Box>
//             </Box>

//             {/* Cụm bên phải: Icon chuông + chấm đỏ báo có thông báo */}
//             <Box pos='relative'>
//               <Image
//                 source={require('@/assets/images/NotificationDemo.png')}
//                 style={{ width: 28, height: 28 }}
//                 resizeMode='contain'
//               />
//               {/* Nút đỏ nhỏ hiển thị số/thông báo mới */}
//               <Box
//                 pos='absolute'
//                 right={-1}
//                 top={-1}
//                 w={10}
//                 h={10}
//                 rounded={5}
//                 backgroundColor={COLORS.red}
//               />
//             </Box>
//           </Box>

//           {/*
//           ===========================
//           2) TIÊU ĐỀ "Overview" + Nút lọc (This month)
//           ===========================
//         */}
//           <Box
//             mt={0}
//             mb={12}
//             flexDirection='row'
//             alignItems='center'
//             justifyContent='space-between'
//             px={4}
//           >
//             <Text fontSize={14} fontWeight='semibold' color={'#000'}>
//               Overview
//             </Text>

//             {/* Nút lọc dạng pill "This month" */}
//             <Box
//               flexDirection='row'
//               alignItems='center'
//               backgroundColor={COLORS.white}
//               borderWidth={1}
//               borderColor={COLORS.cardStroke}
//               rounded={16}
//               px={10}
//               py={6}
//               gap={6}
//             >
//               {/* Chấm tròn xám nhỏ ở đầu pill */}
//               <Box
//                 w={14}
//                 h={14}
//                 rounded={7}
//                 backgroundColor={COLORS.greyPill}
//                 alignItems='center'
//                 justifyContent='center'
//               />
//               <Text fontSize={12} color={COLORS.textSubtle}>
//                 This month
//               </Text>
//             </Box>
//           </Box>

//           {/*
//           ===========================
//           3) HÀNG ĐẦU TIÊN CỦA OVERVIEW
//              - Thẻ lớn "Working days 21" (cam)
//              - Hai thẻ nhỏ dạng pill: "On time", "Late"
//           ===========================
//         */}
//           <Box flexDirection='row' gap={12}>
//             {/* Thẻ lớn bên trái: Working days */}
//             <Box
//               flex={1}
//               backgroundColor={COLORS.orange}
//               rounded={14}
//               p={14}
//               h={124}
//               style={{
//                 shadowColor: COLORS.shadow,
//                 shadowOpacity: 0.15,
//                 shadowRadius: 8,
//                 shadowOffset: { width: 0, height: 4 },
//                 elevation: 4,
//               }}
//             >
//               {/* Hai thanh trắng mờ mô phỏng nét vẽ trang trí góc trên */}
//               <Box w={44} h={14} rounded={7} backgroundColor={'#FFFFFF30'} />
//               <Box
//                 mt={6}
//                 w={60}
//                 h={10}
//                 rounded={5}
//                 backgroundColor={'#FFFFFF20'}
//               />

//               {/* Khu vực nội dung số liệu ở đáy thẻ */}
//               <Box flex={1} justifyContent='flex-end'>
//                 <Text fontSize={12} color={COLORS.white}>
//                   Working days
//                 </Text>
//                 <Text fontSize={36} fontWeight='bold' color={COLORS.white}>
//                   21
//                 </Text>
//               </Box>
//             </Box>

//             {/* Cột bên phải gồm 2 pill thống kê nhỏ */}
//             <Box flex={1} gap={12}>
//               {/* Pill "On time" (nền xanh nhạt) */}
//               <Box
//                 flex={1}
//                 backgroundColor={COLORS.green}
//                 rounded={14}
//                 p={12}
//                 h={56}
//                 justifyContent='center'
//               >
//                 <Box flexDirection='row' alignItems='center' gap={10}>
//                   {/* Huy hiệu tròn số đếm */}
//                   <Box
//                     w={28}
//                     h={28}
//                     rounded={14}
//                     backgroundColor={COLORS.white}
//                     alignItems='center'
//                     justifyContent='center'
//                   >
//                     <Text
//                       fontSize={12}
//                       fontWeight='bold'
//                       color={COLORS.greenText}
//                     >
//                       18
//                     </Text>
//                   </Box>
//                   {/* Nhãn */}
//                   <Box flex={1}>
//                     <Text fontSize={12} color={COLORS.greenText}>
//                       On time
//                     </Text>
//                   </Box>
//                 </Box>
//               </Box>

//               {/* Pill "Late" (nền hồng nhạt) + badge phút */}
//               <Box
//                 flex={1}
//                 backgroundColor={COLORS.pink}
//                 rounded={14}
//                 p={12}
//                 h={56}
//                 justifyContent='center'
//               >
//                 <Box flexDirection='row' alignItems='center' gap={10}>
//                   {/* Huy hiệu tròn số đếm */}
//                   <Box
//                     w={28}
//                     h={28}
//                     rounded={14}
//                     backgroundColor={COLORS.white}
//                     alignItems='center'
//                     justifyContent='center'
//                   >
//                     <Text
//                       fontSize={12}
//                       fontWeight='bold'
//                       color={COLORS.pinkText}
//                     >
//                       02
//                     </Text>
//                   </Box>
//                   {/* Nhãn */}
//                   <Box flex={1}>
//                     <Text fontSize={12} color={COLORS.pinkText}>
//                       Late
//                     </Text>
//                   </Box>
//                   {/* Badge phút đi muộn */}
//                   <Box
//                     backgroundColor={COLORS.white}
//                     rounded={12}
//                     px={8}
//                     py={4}
//                     alignSelf='flex-start'
//                   >
//                     <Text fontSize={10} color={COLORS.pinkText}>
//                       146 mins
//                     </Text>
//                   </Box>
//                 </Box>
//               </Box>
//             </Box>
//           </Box>

//           {/*
//           ===========================
//           4) HÀNG THỨ HAI CỦA OVERVIEW
//              - 3 thẻ nhỏ: Absent / On leave / Overtime work
//           ===========================
//         */}
//           <Box mt={12} flexDirection='row' gap={12}>
//             {/* Absent */}
//             <Box
//               flex={1}
//               backgroundColor={COLORS.white}
//               borderWidth={1}
//               borderColor={COLORS.cardStroke}
//               rounded={14}
//               p={12}
//               h={64}
//               justifyContent='space-between'
//             >
//               <Text fontSize={12} color={COLORS.textSubtle}>
//                 Absent
//               </Text>
//               <Box
//                 flexDirection='row'
//                 alignItems='flex-end'
//                 justifyContent='space-between'
//               >
//                 <Text fontSize={18} fontWeight='semibold' color={'#111'}>
//                   03
//                 </Text>
//                 {/* chấm màu trang trí góc phải */}
//                 <Box w={20} h={20} rounded={10} backgroundColor={'#FFCDD2'} />
//               </Box>
//             </Box>

//             {/* On leave */}
//             <Box
//               flex={1}
//               backgroundColor={COLORS.white}
//               borderWidth={1}
//               borderColor={COLORS.cardStroke}
//               rounded={14}
//               p={12}
//               h={64}
//               justifyContent='space-between'
//             >
//               <Text fontSize={12} color={COLORS.textSubtle}>
//                 On leave
//               </Text>
//               <Box
//                 flexDirection='row'
//                 alignItems='flex-end'
//                 justifyContent='space-between'
//               >
//                 <Text fontSize={18} fontWeight='semibold' color={'#111'}>
//                   11
//                 </Text>
//                 <Box w={20} h={20} rounded={10} backgroundColor={'#FFE0B2'} />
//               </Box>
//             </Box>

//             {/* Overtime work */}
//             <Box
//               flex={1}
//               backgroundColor={COLORS.white}
//               borderWidth={1}
//               borderColor={COLORS.cardStroke}
//               rounded={14}
//               p={12}
//               h={64}
//               justifyContent='space-between'
//             >
//               <Text fontSize={12} color={COLORS.textSubtle}>
//                 Overtime work
//               </Text>
//               <Box
//                 flexDirection='row'
//                 alignItems='flex-end'
//                 justifyContent='space-between'
//               >
//                 <Text fontSize={18} fontWeight='semibold' color={'#111'}>
//                   21
//                 </Text>
//                 <Box w={20} h={20} rounded={10} backgroundColor={COLORS.cyan} />
//               </Box>
//             </Box>
//           </Box>

//           {/*
//           ===========================
//           5) TIÊU ĐỀ "Today time"
//           ===========================
//         */}
//           <Box
//             mt={18}
//             mb={12}
//             flexDirection='row'
//             alignItems='center'
//             justifyContent='space-between'
//             px={4}
//           >
//             <Text fontSize={14} fontWeight='semibold' color={'#000'}>
//               Today time
//             </Text>
//             {/* Không có nút phải cho section này (theo thiết kế) */}
//           </Box>

//           {/*
//           ===========================
//           6) THẺ "Today time"
//              - Dòng ngày tháng
//              - Khối nền cam nhạt chứa 2 cột: Clock in / Clock out
//           ===========================
//         */}
//           <Box
//             backgroundColor={COLORS.white}
//             rounded={16}
//             p={14}
//             style={{
//               shadowColor: COLORS.shadow,
//               shadowOpacity: 0.12,
//               shadowRadius: 10,
//               shadowOffset: { width: 0, height: 6 },
//               elevation: 6,
//             }}
//           >
//             {/* Ngày tháng hiển thị ở trên */}
//             <Text fontSize={12} fontWeight='medium' color={'#141414'}>
//               {dateStr}
//             </Text>

//             {/* Khối nội dung giờ vào/ra */}
//             <Box
//               mt={10}
//               backgroundColor={COLORS.orangeSoft}
//               rounded={12}
//               p={12}
//             >
//               <Box flexDirection='row' alignItems='stretch'>
//                 {/* Cột trái: Clock in */}
//                 <Box flex={1} pr={12}>
//                   <Text fontSize={12} color={COLORS.textSubtle}>
//                     Clock in
//                   </Text>
//                   <Box mt={8} flexDirection='row' alignItems='center' gap={8}>
//                     <Text fontSize={22} fontWeight='bold' color={'#141414'}>
//                       09:29
//                     </Text>
//                     <Text
//                       fontSize={12}
//                       fontWeight='semibold'
//                       color={COLORS.textSubtle}
//                     >
//                       AM
//                     </Text>
//                   </Box>
//                 </Box>

//                 {/* Vạch chia dọc ở giữa */}
//                 <Box w={1} backgroundColor={'#FFFFFFAA'} />

//                 {/* Cột phải: Clock out */}
//                 <Box flex={1} pl={12}>
//                   <Text fontSize={12} color={COLORS.textSubtle}>
//                     Clock out
//                   </Text>
//                   <Box mt={8} flexDirection='row' alignItems='center' gap={8}>
//                     <Text
//                       fontSize={22}
//                       fontWeight='bold'
//                       color={COLORS.textSubtle}
//                     >
//                       --:--
//                     </Text>
//                     <Text
//                       fontSize={12}
//                       fontWeight='semibold'
//                       color={COLORS.textSubtle}
//                     >
//                       --
//                     </Text>
//                   </Box>
//                 </Box>
//               </Box>
//             </Box>
//           </Box>

//           {/*
//           ===========================
//           7) TIÊU ĐỀ "Daily Work Hours" + Nút lọc "Last 7 days"
//           ===========================
//         */}
//           <Box
//             mt={18}
//             mb={12}
//             flexDirection='row'
//             alignItems='center'
//             justifyContent='space-between'
//             px={4}
//           >
//             <Text fontSize={14} fontWeight='semibold' color={'#000'}>
//               Daily Work Hours
//             </Text>

//             {/* Nút lọc dạng pill "Last 7 days" */}
//             <Box
//               flexDirection='row'
//               alignItems='center'
//               backgroundColor={COLORS.white}
//               borderWidth={1}
//               borderColor={COLORS.cardStroke}
//               rounded={16}
//               px={10}
//               py={6}
//               gap={6}
//             >
//               <Box
//                 w={14}
//                 h={14}
//                 rounded={7}
//                 backgroundColor={COLORS.greyPill}
//               />
//               <Text fontSize={12} color={COLORS.textSubtle}>
//                 Last 7 days
//               </Text>
//             </Box>
//           </Box>

//           {/*
//           ===========================
//           8) VÙNG BIỂU ĐỒ (Placeholder)
//              - Có thể thay bằng chart thực tế sau này
//           ===========================
//         */}
//           <Box
//             h={120}
//             mt={8}
//             backgroundColor={COLORS.white}
//             rounded={12}
//             borderWidth={1}
//             borderColor={COLORS.cardStroke}
//             alignItems='center'
//             justifyContent='center'
//           >
//             <Text fontSize={12} color={COLORS.textSubtle}>
//               Chart placeholder
//             </Text>
//           </Box>
//         </Box>
//       </Box>
//     </>
//   );
// };

// export default InternalScreen;
