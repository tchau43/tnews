// import React, { useMemo } from 'react';
// import { ScrollView } from 'react-native';
// import {
//   SafeAreaView,
//   useSafeAreaInsets,
// } from 'react-native-safe-area-context';
// import { Box } from '@/components/common/Layout/Box';
// import { Text } from '@/components/common/Text/Text';
// import { PrivacyPolicyContent } from '@/features/privacy-policy/components/PrivacyPolicyContent';
// import type { PrivacyPolicyData } from '@/features/privacy-policy/types';
// import { useTheme } from '@react-navigation/native';
// import { FontSize } from '@/theme/fonts';
// import { useTranslation } from 'react-i18next';

// const LAST_UPDATED = 'February 07, 2022';

// export default function TermsAndConditionsScreen() {
//   const { colors } = useTheme();
//   const { bottom } = useSafeAreaInsets();
//   const { t } = useTranslation('common');
//   const { t, i18n } = useTranslation('terms');

//   // Build sections data (ids are stable for keys)
//   const data = useMemo<PrivacyPolicyData>(() => ({
//     sections: [
//       {
//         id: 'acceptanceOfTerms',
//         title: tTerms('sections.acceptanceOfTerms.title'),
//         content: tTerms('sections.acceptanceOfTerms.content'),
//       },
//       {
//         id: 'useOfService',
//         title: tTerms('sections.useOfService.title'),
//         content: tTerms('sections.useOfService.content'),
//       },
//       {
//         id: 'intellectualProperty',
//         title: tTerms('sections.intellectualProperty.title'),
//         content: tTerms('sections.intellectualProperty.content'),
//       },
//       {
//         id: 'accuracyOfInformation',
//         title: tTerms('sections.accuracyOfInformation.title'),
//         content: tTerms('sections.accuracyOfInformation.content'),
//       },
//       {
//         id: 'privacy',
//         title: tTerms('sections.privacy.title'),
//         content: tTerms('sections.privacy.content'),
//       },
//       {
//         id: 'limitationOfLiability',
//         title: tTerms('sections.limitationOfLiability.title'),
//         content: tTerms('sections.limitationOfLiability.content'),
//       },
//       {
//         id: 'changesToTerms',
//         title: tTerms('sections.changesToTerms.title'),
//         content: tTerms('sections.changesToTerms.content'),
//       },
//       {
//         id: 'contactUs',
//         title: tTerms('sections.contactUs.title'),
//         content: tTerms('sections.contactUs.content'),
//       },
//     ],
//   }), [i18n.language]);

//   return (
//     <SafeAreaView style={{ flex: 1, backgroundColor: colors.surface }}>
//       <Box flex={1}>
//         {/* Header */}
//         <Box px={16} pt={8} pb={4} backgroundColor={colors.surface}>
//           <Text fontSize={FontSize.MEDIUM} color={colors.textSecondary}>
//             {tTerms('lastUpdated', { date: LAST_UPDATED })}
//           </Text>
//         </Box>

//         {/* Intro */}
//         <Box px={16} pb={16} backgroundColor={colors.surface}>
//           <Text fontSize={FontSize.SMALL} color={colors.text} style={{ lineHeight: 20 }}>
//             {tTerms('intro')}
//           </Text>
//         </Box>

//         {/* Scrollable Content */}
//         <ScrollView
//           style={{ flex: 1 }}
//           showsVerticalScrollIndicator
//           contentInsetAdjustmentBehavior="automatic"
//           contentContainerStyle={{ paddingBottom: bottom + 20 }}
//         >
//           <PrivacyPolicyContent data={data} />
//         </ScrollView>
//       </Box>
//     </SafeAreaView>
//   );
// }


