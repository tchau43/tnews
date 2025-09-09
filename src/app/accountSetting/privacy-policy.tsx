import React, { useRef } from 'react';
import { ScrollView, Linking, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { useTheme } from '@react-navigation/native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { FontSize } from '@/theme/fonts';
import { useTranslation } from 'react-i18next';

export default function TermPrivacyScreen() {
  const { colors } = useTheme();
  const navigation = useNavigation();
  const { t } = useTranslation('privacyPolicy');
  const scrollViewRef = useRef<ScrollView>(null);
  const sectionRefs = useRef<{ [key: string]: number }>({});

  const scrollToSection = (sectionKey: string) => {
    if (sectionRefs.current[sectionKey] && scrollViewRef.current) {
      scrollViewRef.current.scrollTo({
        y: sectionRefs.current[sectionKey] - 100,
        animated: true,
      });
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.surface }} edges={['bottom']}>
      <ScrollView
        ref={scrollViewRef}
        contentContainerStyle={{ marginHorizontal: 24, marginTop: 20 }}
      >
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginBottom: 16, color: colors.textSecondary }}
        >
          {t('header.title')} (
          <Text color={colors.text} fontWeight='medium'>
            "{t('header.company')}"
          </Text>
          ,{' '}
          <Text color={colors.text} fontWeight='medium'>
            "{t('header.companyUs')}"
          </Text>
          , or{' '}
          <Text color={colors.text} fontWeight='medium'>
            "{t('header.companyOur')}"
          </Text>
          ), {t('header.description')} (
          <Text color={colors.text} fontWeight='medium'>
            "{t('header.process')}"
          </Text>
          ) {t('header.services')} (
          <Text color={colors.text} fontWeight='medium'>
            "{t('header.services')}"
          </Text>
          ), including when you:
        </Text>
        <Box mb={16}>
          <Box flexDirection='row' alignItems='flex-start' mb={8}>
            <Text
              fontSize={FontSize.MEDIUM}
              style={{ marginRight: 6, color: colors.textSecondary }}
            >
              •
            </Text>
            <Text
              fontSize={FontSize.MEDIUM}
              style={{ flex: 1, color: colors.textSecondary }}
            >
              {t('header.bulletPoints.website')}
            </Text>
          </Box>
          <Box flexDirection='row' alignItems='flex-start' mb={8}>
            <Text
              fontSize={FontSize.MEDIUM}
              style={{ marginRight: 6, color: colors.textSecondary }}
            >
              •
            </Text>
            <Text
              fontSize={FontSize.MEDIUM}
              style={{ flex: 1, color: colors.textSecondary }}
            >
              {t('header.bulletPoints.services')}
            </Text>
          </Box>
          <Box flexDirection='row' alignItems='flex-start'>
            <Text
              fontSize={FontSize.MEDIUM}
              style={{ marginRight: 6, color: colors.textSecondary }}
            >
              •
            </Text>
            <Text
              fontSize={FontSize.MEDIUM}
              style={{ flex: 1, color: colors.textSecondary }}
            >
              {t('header.bulletPoints.engagement')}
            </Text>
          </Box>
        </Box>
        <Text fontSize={FontSize.MEDIUM} style={{ color: colors.textSecondary }}>
          {t('header.questions')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          {t('header.lastUpdated')}
        </Text>
        <Text
          fontSize={FontSize.EXTRA_LARGE}
          fontWeight='bold'
          style={{ marginTop: 24, color: colors.primary }}
        >
          {t('summary.title')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          {t('summary.description')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          {t('summary.whatPersonalInfo')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          {t('summary.sensitiveInfo')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          {t('summary.thirdPartyInfo')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          {t('summary.howProcess')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          {t('summary.shareInfo')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          {t('summary.keepSafe')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          {t('summary.yourRights')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          {t('summary.exerciseRights')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          {t('summary.learnMore')}
        </Text>
        <Text
          fontSize={FontSize.EXTRA_LARGE}
          fontWeight='bold'
          style={{ marginTop: 24, color: colors.primary }}
        >
          {t('tableOfContents.title')}
        </Text>

        <Box style={{ marginTop: 16 }}>
          {(t('tableOfContents.sections', { returnObjects: true }) as unknown as any[]).map((item: any, index: number) => (
            <TouchableOpacity
              key={index}
              onPress={() => scrollToSection(item.key)}
              style={{
                paddingVertical: 8,
                paddingHorizontal: 12,
                marginBottom: 4,
                backgroundColor: colors.surface,
                borderRadius: 8,
                borderLeftWidth: 3,
                borderLeftColor: colors.primary,
              }}
            >
              <Text
                fontSize={FontSize.MEDIUM}
                style={{ color: colors.primary, fontWeight: 'medium' }}
              >
                {item.num}. {item.title}
              </Text>
            </TouchableOpacity>
          ))}
        </Box>

        {/* 1. WHAT INFORMATION DO WE COLLECT? */}
        <Box
          onLayout={event => {
            sectionRefs.current.section1 = event.nativeEvent.layout.y;
          }}
        >
          <Text
            fontSize={FontSize.EXTRA_LARGE}
            fontWeight='bold'
            style={{ marginTop: 24, color: colors.primary }}
          >
            {t('section1.title')}
          </Text>
        </Box>

        <Text fontSize={FontSize.LARGE} fontWeight='bold' style={{ marginTop: 16, color: colors.text }}>
          {t('section1.personalInfo.title')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          {t('section1.personalInfo.short')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          {t('section1.personalInfo.description')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          {t('section1.personalInfo.details')}
        </Text>
        <Box mt={8}>
          {(t('section1.personalInfo.items', { returnObjects: true }) as unknown as string[]).map((item: string, index: number) => (
            <Box key={index} flexDirection='row' alignItems='flex-start' mb={6}>
              <Text
                fontSize={FontSize.MEDIUM}
                style={{ marginRight: 6, color: colors.textSecondary }}
              >
                •
              </Text>
              <Text
                fontSize={FontSize.MEDIUM}
                style={{ flex: 1, color: colors.textSecondary }}
              >
                {item}
              </Text>
            </Box>
          ))}
        </Box>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          {t('section1.personalInfo.sensitive')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          {t('section1.personalInfo.accuracy')}
        </Text>

        <Text fontSize={FontSize.LARGE} fontWeight='bold' style={{ marginTop: 16, color: colors.text }}>
          {t('section1.autoCollected.title')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          {t('section1.autoCollected.short')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          {t('section1.autoCollected.description')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          {t('section1.autoCollected.description')}
        </Text>
        <Box mt={8}>
          {(t('section1.autoCollected.items', { returnObjects: true }) as unknown as string[]).map((item: string, index: number) => (
            <Box key={index} flexDirection='row' alignItems='flex-start' mb={6}>
              <Text
                fontSize={FontSize.MEDIUM}
                style={{ marginRight: 6, color: colors.textSecondary }}
              >
                •
              </Text>
              <Text
                fontSize={FontSize.MEDIUM}
                style={{ flex: 1, color: colors.textSecondary }}
              >
                {item}
              </Text>
            </Box>
          ))}
        </Box>

        {/* 2. HOW DO WE PROCESS YOUR INFORMATION? */}
        <Box
          onLayout={event => {
            sectionRefs.current.section2 = event.nativeEvent.layout.y;
          }}
        >
          <Text
            fontSize={FontSize.EXTRA_LARGE}
            fontWeight='bold'
            style={{ marginTop: 24 }}
            color={colors.primary}
          >
            {t('section2.title')}
          </Text>
        </Box>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          {t('section2.short')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          {t('section2.description')}
        </Text>
        <Box mt={8}>
          {(t('section2.items', { returnObjects: true }) as unknown as string[]).map((item: string, index: number) => (
            <Box key={index} flexDirection='row' alignItems='flex-start' mb={6}>
              <Text
                fontSize={FontSize.MEDIUM}
                style={{ marginRight: 6, color: colors.textSecondary }}
              >
                •
              </Text>
              <Text
                fontSize={FontSize.MEDIUM}
                style={{ flex: 1, color: colors.textSecondary }}
              >
                {item}
              </Text>
            </Box>
          ))}
        </Box>

        {/* 3. WHAT LEGAL BASES DO WE RELY ON TO PROCESS YOUR INFORMATION? */}
        <Box
          onLayout={event => {
            sectionRefs.current.section3 = event.nativeEvent.layout.y;
          }}
        >
          <Text
            fontSize={FontSize.EXTRA_LARGE}
            fontWeight='bold'
            style={{ marginTop: 24 }}
            color={colors.primary}
          >
            {t('section3.title')}
          </Text>
        </Box>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          {t('section3.short')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          {t('section3.description')}
        </Text>

        {/* 4. WHEN AND WITH WHOM DO WE SHARE YOUR PERSONAL INFORMATION? */}
        <Box
          onLayout={event => {
            sectionRefs.current.section4 = event.nativeEvent.layout.y;
          }}
        >
          <Text
            fontSize={FontSize.EXTRA_LARGE}
            fontWeight='bold'
            style={{ marginTop: 24 }}
            color={colors.primary}
          >
            {t('section4.title')}
          </Text>
        </Box>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          {t('section4.short')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          {t('section4.businessTransfers')}
        </Text>

        {/* 5. DO WE USE COOKIES AND OTHER TRACKING TECHNOLOGIES? */}
        <Box
          onLayout={event => {
            sectionRefs.current.section5 = event.nativeEvent.layout.y;
          }}
        >
          <Text
            fontSize={FontSize.EXTRA_LARGE}
            fontWeight='bold'
            style={{ marginTop: 24, color: colors.primary }}
          >
            {t('section5.title')}
          </Text>
        </Box>
        <Text
          fontSize={FontSize.MEDIUM}
          fontWeight='medium'
          style={{ marginTop: 16, color: colors.text }}
        >
          {t('section5.short')}
        </Text>

        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          {t('section5.description')}
        </Text>

        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          {t('section5.thirdParty')}
        </Text>

        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          {t('section5.optOut')}
        </Text>

        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          {t('section5.cookieNotice')}
        </Text>

        <Text
          fontSize={FontSize.LARGE}
          fontWeight='bold'
          style={{ marginTop: 20, color: colors.text }}
        >
          {t('section5.googleAnalytics.title')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 8, color: colors.textSecondary, lineHeight: 22 }}
        >
          {t('section5.googleAnalytics.description')}
        </Text>

        {/* 6. HOW LONG DO WE KEEP YOUR INFORMATION? */}
        <Box
          onLayout={event => {
            sectionRefs.current.section6 = event.nativeEvent.layout.y;
          }}
        >
          <Text
            fontSize={FontSize.EXTRA_LARGE}
            fontWeight='bold'
            style={{ marginTop: 24, color: colors.primary }}
          >
            {t('section6.title')}
          </Text>
        </Box>
        <Text
          fontSize={FontSize.MEDIUM}
          fontWeight='medium'
          style={{ marginTop: 16, color: colors.text }}
        >
          {t('section6.short')}
        </Text>

        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          {t('section6.description')}
        </Text>

        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          {t('section6.deletion')}
        </Text>


        {/* 7. HOW DO WE KEEP YOUR INFORMATION SAFE? */}
        <Box
          onLayout={event => {
            sectionRefs.current.section7 = event.nativeEvent.layout.y;
          }}
        >
          <Text
            fontSize={FontSize.EXTRA_LARGE}
            fontWeight='bold'
            style={{ marginTop: 24, color: colors.primary }}
          >
            {t('section7.title')}
          </Text>
        </Box>
        <Text
          fontSize={FontSize.MEDIUM}
          fontWeight='medium'
          style={{ marginTop: 16, color: colors.text }}
        >
          {t('section7.short')}
        </Text>

        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          {t('section7.description')}
        </Text>

        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          {t('section7.risk')}
        </Text>


        {/* 8. DO WE COLLECT INFORMATION FROM MINORS? */}
        <Box
          onLayout={event => {
            sectionRefs.current.section8 = event.nativeEvent.layout.y;
          }}
        >
          <Text
            fontSize={FontSize.EXTRA_LARGE}
            fontWeight='bold'
            style={{ marginTop: 24, color: colors.primary }}
          >
            {t('section8.title')}
          </Text>
        </Box>
        <Text
          fontSize={FontSize.MEDIUM}
          fontWeight='medium'
          style={{ marginTop: 16, color: colors.text }}
        >
          {t('section8.short')}
        </Text>

        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          {t('section8.description')}
        </Text>

        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          {t('section8.deactivation')}
        </Text>

        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          {t('section8.contact')}
        </Text>


        {/* 9. WHAT ARE YOUR PRIVACY RIGHTS? */}
        <Box
          onLayout={event => {
            sectionRefs.current.section9 = event.nativeEvent.layout.y;
          }}
        >
          <Text
            fontSize={FontSize.EXTRA_LARGE}
            fontWeight='bold'
            style={{ marginTop: 24, color: colors.primary }}
          >
            {t('section9.title')}
          </Text>
        </Box>
        <Text
          fontSize={FontSize.MEDIUM}
          fontWeight='medium'
          style={{ marginTop: 16, color: colors.text }}
        >
          {t('section9.short')}
        </Text>

        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
                {t('section9.title')}
        </Text>

        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          {t('section9.regions')}
        </Text>

        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          {t('section9.automated')}
        </Text>


        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
                {t('section9.compliance')}
        </Text>

        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          {t('section9.yourRights')}
        </Text>

        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          {t('section9.switzerland')}
        </Text>

        <Text
          fontSize={FontSize.LARGE}
          fontWeight='bold'
          style={{ marginTop: 20, color: colors.text }}
        >
          {t('section9.withdrawing.title')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 8, color: colors.textSecondary, lineHeight: 22 }}
        >
          {t('section9.withdrawing.description')}
        </Text>

        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          {t('section9.withdrawing.effect')}
        </Text>

        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          {t('section9.withdrawing.contact')}
        </Text>

        {/* 10. CONTROLS FOR DO-NOT-TRACK FEATURES */}
        <Box
          onLayout={event => {
            sectionRefs.current.section10 = event.nativeEvent.layout.y;
          }}
        >
          <Text
            fontSize={FontSize.EXTRA_LARGE}
            fontWeight='bold'
            style={{ marginTop: 24, color: colors.primary }}
          >
            {t('section10.title')}
          </Text>
        </Box>
        <Text
          fontSize={FontSize.MEDIUM}
          fontWeight='medium'
          style={{ marginTop: 16, color: colors.text }}
        >
          {t('section10.short')}
        </Text>

        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          {t('section10.description')}
        </Text>

        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          {t('section10.standard')}
        </Text>

        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          {t('section10.future')}
        </Text>



        {/* 11. DO UNITED STATES RESIDENTS HAVE SPECIFIC PRIVACY RIGHTS? */}
        <Box
          onLayout={event => {
            sectionRefs.current.section11 = event.nativeEvent.layout.y;
          }}
        >
          <Text
            fontSize={FontSize.EXTRA_LARGE}
            fontWeight='bold'
            style={{ marginTop: 24, color: colors.primary }}
          >
            {t('section11.title')}
          </Text>
        </Box>
        <Text
          fontSize={FontSize.MEDIUM}
          fontWeight='bold'
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          {t('section11.short')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          {t('section11.description')}
        </Text>

        <Text
          fontSize={FontSize.LARGE}
          fontWeight='bold'
          style={{ marginTop: 24, color: colors.text }}
        >
          {t('section11.categories.title')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          {t('section11.categories.description')}
        </Text>

        {/* Privacy Table */}
        <Box
          style={{
            borderWidth: 1,
            borderColor: colors.border,
            borderRadius: 8,
            marginTop: 16,
            backgroundColor: colors.background,
          }}
        >
          {/* Table Header */}
          <Box
            flexDirection='row'
            style={{
              borderBottomWidth: 1,
              borderBottomColor: colors.border,
              backgroundColor: colors.surface,
            }}
          >
            <Box
              flex={1}
              style={{
                padding: 12,
                borderRightWidth: 1,
                borderRightColor: colors.border,
              }}
            >
              <Text fontSize={FontSize.MEDIUM} fontWeight='bold' color={colors.text}>
                {t('section11.categories.table.headers.category')}
              </Text>
            </Box>
            <Box
              flex={2}
              style={{
                padding: 12,
                borderRightWidth: 1,
                borderRightColor: colors.border,
              }}
            >
              <Text fontSize={FontSize.MEDIUM} fontWeight='bold' color={colors.text}>
                {t('section11.categories.table.headers.examples')}
              </Text>
            </Box>
            <Box style={{ padding: 12, minWidth: 70 }}>
              <Text fontSize={FontSize.MEDIUM} fontWeight='bold' color={colors.text}>
                {t('section11.categories.table.headers.collected')}
              </Text>
            </Box>
          </Box>

          {/* Table Rows */}
          {(t('section11.categories.table.rows', { returnObjects: true }) as unknown as any[]).map((row: any, index: number) => (
            <Box
              key={index}
              flexDirection='row'
              style={{
                borderBottomWidth: index < 11 ? 1 : 0,
                borderBottomColor: colors.border,
              }}
            >
              <Box
                flex={1}
                style={{
                  padding: 12,
                  borderRightWidth: 1,
                  borderRightColor: colors.border,
                }}
              >
                <Text fontSize={FontSize.MEDIUM} color={colors.text}>
                  {row.category}
                </Text>
              </Box>
              <Box
                flex={2}
                style={{
                  padding: 12,
                  borderRightWidth: 1,
                  borderRightColor: colors.border,
                }}
              >
                <Text fontSize={FontSize.MEDIUM} color={colors.textSecondary}>
                  {row.example}
                </Text>
              </Box>
              <Box style={{ padding: 12, minWidth: 70, alignItems: 'center' }}>
                <Text
                  fontSize={FontSize.MEDIUM}
                  fontWeight='bold'
                  color={
                    row.collected === 'YES'
                      ? colors.primary
                      : colors.textSecondary
                  }
                >
                  {row.collected}
                </Text>
              </Box>
            </Box>
          ))}
        </Box>

        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          {t('section11.otherInfo')}
        </Text>
        <Box mt={8}>
          {(t('section11.otherInfoItems', { returnObjects: true }) as unknown as string[]).map((item: string, index: number) => (
            <Box key={index} flexDirection='row' alignItems='flex-start' mb={6}>
              <Text
                fontSize={FontSize.MEDIUM}
                style={{ marginRight: 6, color: colors.primary }}
              >
                •
              </Text>
              <Text
                fontSize={FontSize.MEDIUM}
                style={{ flex: 1, color: colors.textSecondary }}
              >
                {item}
              </Text>
            </Box>
          ))}
        </Box>

        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          {t('section11.retention')}
        </Text>
        <Box mt={8}>
          {(t('section11.retentionItems', { returnObjects: true }) as unknown as string[]).map((item: string, index: number) => (
            <Box key={index} flexDirection='row' alignItems='flex-start' mb={6}>
              <Text
                fontSize={FontSize.MEDIUM}
                style={{ marginRight: 6, color: colors.primary }}
              >
                •
              </Text>
              <Text
                fontSize={FontSize.MEDIUM}
                style={{ flex: 1, color: colors.textSecondary }}
              >
                {item}
              </Text>
            </Box>
          ))}
        </Box>

        <Text
          fontSize={FontSize.LARGE}
          fontWeight='bold'
          style={{ marginTop: 24, color: colors.text }}
        >
          {t('section11.sources.title')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          {t('section11.sources.description')}
        </Text>

        <Text
          fontSize={FontSize.LARGE}
          fontWeight='bold'
          style={{ marginTop: 24, color: colors.text }}
        >
                {t('section11.usage.title')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
                {t('section11.usage.description')}
        </Text>

        <Text
          fontSize={FontSize.LARGE}
          fontWeight='bold'
          style={{ marginTop: 16, color: colors.text }}
        >
          {t('section11.sharing.title')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          {t('section11.sharing.description')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          {t('section11.sharing.business')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          {t('section11.sharing.noSelling')}
        </Text>

        <Text
          fontSize={FontSize.LARGE}
          fontWeight='bold'
          style={{ marginTop: 24, color: colors.text }}
        >
          {t('section11.rights.title')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          {t('section11.rights.description')}
        </Text>
        <Box mt={8}>
          {(t('section11.rights.items', { returnObjects: true }) as unknown as string[]).map((right: string, index: number) => (
            <Box key={index} flexDirection='row' alignItems='flex-start' mb={6}>
              <Text
                fontSize={FontSize.MEDIUM}
                style={{ marginRight: 6, color: colors.primary }}
              >
                •
              </Text>
              <Text
                fontSize={FontSize.MEDIUM}
                style={{ flex: 1, color: colors.textSecondary }}
              >
                {right}
              </Text>
            </Box>
          ))}
        </Box>

        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          {t('section11.rights.additional')}
        </Text>
        <Box mt={8}>
          {(t('section11.rights.additionalItems', { returnObjects: true }) as unknown as string[]).map((right: string, index: number) => (
            <Box key={index} flexDirection='row' alignItems='flex-start' mb={6}>
              <Text
                fontSize={FontSize.MEDIUM}
                style={{ marginRight: 6, color: colors.primary }}
              >
                •
              </Text>
              <Text
                fontSize={FontSize.MEDIUM}
                style={{ flex: 1, color: colors.textSecondary }}
              >
                {right}
              </Text>
            </Box>
          ))}
        </Box>

        <Text
          fontSize={FontSize.LARGE}
          fontWeight='bold'
          style={{ marginTop: 24, color: colors.text }}
        >
          {t('section11.exercise.title')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          {t('section11.exercise.description')}{' '}
          <Text
            color={colors.primary}
            style={{ textDecorationLine: 'underline' }}
            onPress={() => Linking.openURL(t('section11.exercise.linkUrl1'))}
          >
            {t('section11.exercise.linkText1')}
          </Text>
          {t('section11.exercise.descriptionMiddle')}{' '}
          <Text
            color={colors.primary}
            style={{ textDecorationLine: 'underline' }}
            onPress={() => Linking.openURL(t('section11.exercise.linkUrl2'))}
          >
            {t('section11.exercise.linkText2')}
          </Text>
          {t('section11.exercise.descriptionEnd')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          {t('section11.exercise.agent')}
        </Text>

        <Text
          fontSize={FontSize.LARGE}
          fontWeight='bold'
          style={{ marginTop: 24, color: colors.text }}
        >
          {t('section11.verification.title')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          {t('section11.verification.description')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          {t('section11.verification.agent')}
        </Text>

        <Text
          fontSize={FontSize.LARGE}
          fontWeight='bold'
          style={{ marginTop: 24, color: colors.text }}
        >
          {t('section11.appeals.title')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          {t('section11.appeals.description')}
        </Text>

        <Text
          fontSize={FontSize.LARGE}
          fontWeight='bold'
          style={{ marginTop: 24, color: colors.text }}
        >
          {t('section11.shineTheLight.title')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          {t('section11.shineTheLight.description')}{' '}
          <Text
            color={colors.primary}
            style={{ textDecorationLine: 'underline' }}
            onPress={() => Linking.openURL(t('section11.shineTheLight.linkUrl'))}
          >
            {t('section11.shineTheLight.linkText')}
          </Text>
        </Text>

        {/* 12. DO WE MAKE UPDATES TO THIS NOTICE? */}
        <Box
          onLayout={event => {
            sectionRefs.current.section12 = event.nativeEvent.layout.y;
          }}
        >
          <Text
            fontSize={FontSize.EXTRA_LARGE}
            fontWeight='bold'
            style={{ marginTop: 24, color: colors.primary }}
          >
            {t('section12.title')}
          </Text>
        </Box>
        <Text
          fontSize={FontSize.MEDIUM}
          fontWeight='bold'
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          {t('section12.short')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          {t('section12.description')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          {t('section12.description')}
        </Text>

        {/* 13. HOW CAN YOU CONTACT US ABOUT THIS NOTICE? */}
        <Box
          onLayout={event => {
            sectionRefs.current.section13 = event.nativeEvent.layout.y;
          }}
        >
          <Text
            fontSize={FontSize.EXTRA_LARGE}
            fontWeight='bold'
            style={{ marginTop: 24, color: colors.primary }}
          >
            {t('section13.title')}
          </Text>
        </Box>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          {t('section13.description')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          {t('section13.company')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 4, color: colors.textSecondary }}
        >
          {t('section13.address.0')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 4, color: colors.textSecondary }}
        >
          {t('section13.address.1')}
        </Text>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 4, color: colors.textSecondary }}
        >
          {t('section13.address.2')}
        </Text>

        {/* 14. HOW CAN YOU REVIEW, UPDATE, OR DELETE THE DATA WE COLLECT FROM YOU? */}
        <Box
          onLayout={event => {
            sectionRefs.current.section14 = event.nativeEvent.layout.y;
          }}
        >
          <Text
            fontSize={FontSize.EXTRA_LARGE}
            fontWeight='bold'
            style={{ marginTop: 24, color: colors.primary }}
          >
            {t('section14.title')}
          </Text>
        </Box>
        <Text
          fontSize={FontSize.MEDIUM}
          style={{ marginTop: 8, color: colors.textSecondary, paddingBottom: 16 }}
        >
          {t('section14.description')}{' '}
          <Text
            color={colors.primary}
            style={{ textDecorationLine: 'underline' }}
            onPress={() => Linking.openURL(t('section14.linkUrl'))}
          >
            {t('section14.linkText')}
          </Text>
          .
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
