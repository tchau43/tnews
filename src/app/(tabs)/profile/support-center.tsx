import React, { useState, useMemo } from 'react';
import { ScrollView, SafeAreaView } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import { FAQAccordion } from '@/features/support-center/components/FAQAccordion';
import { SearchBar } from '@/features/support-center/components/SearchBar';
import type { FAQItem } from '@/features/support-center/types';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';

export default function SupportCenterScreen() {
  const { colors } = useTheme();
  const { t, i18n } = useTranslation('supportCenter');
  const [searchText, setSearchText] = useState('');
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const faqData: FAQItem[] = useMemo(
    () => [
      {
        id: '1',
        question: t('faqs.resetPassword.question'),
        answer: t('faqs.resetPassword.answer'),
      },
      {
        id: '2',
        question: t('faqs.updateAccountInfo.question'),
        answer: t('faqs.updateAccountInfo.answer'),
      },
      {
        id: '3',
        question: t('faqs.technicalIssues.question'),
        answer: t('faqs.technicalIssues.answer'),
      },
      {
        id: '4',
        question: t('faqs.deleteAccount.question'),
        answer: t('faqs.deleteAccount.answer'),
      },
      {
        id: '5',
        question: t('faqs.appUpdates.question'),
        answer: t('faqs.appUpdates.answer'),
      },
    ],
    [i18n.language],
  );

  const filteredFAQs = useMemo(() => {
    if (!searchText.trim()) {
      return faqData;
    }
    const q = searchText.toLocaleLowerCase(i18n.language);
    return faqData.filter(item => {
      const question = item.question.toLocaleLowerCase(i18n.language);
      const answer = item.answer.toLocaleLowerCase(i18n.language);
      return question.includes(q) || answer.includes(q);
    });
  }, [searchText, faqData, i18n.language]);

  const handleToggle = (id: string) => {
    setExpandedItems(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView style={{ flex: 1 }} keyboardShouldPersistTaps='handled'>
        <Box pt={20}>
          {/* <Text
            fontSize={24}
            fontWeight='bold'
            color={colors.text}
            align='center'
            mb={8}
          >
            Support Center
          </Text> */}

          <SearchBar
            value={searchText}
            onChangeText={setSearchText}
            placeholder={t('searchPlaceholder')}
          />

          <Box mt={8}>
            {filteredFAQs.map(item => (
              <FAQAccordion
                key={item.id}
                item={item}
                isExpanded={expandedItems.has(item.id)}
                onToggle={handleToggle}
              />
            ))}
          </Box>
        </Box>
      </ScrollView>
    </SafeAreaView>
  );
}
