import React, { useState, useMemo } from 'react';
import { ScrollView, SafeAreaView } from 'react-native';
import { Box } from '@/components/common/Layout/Box';
import {
  FAQAccordion,
  SearchBar,
  FAQItem,
} from '@/features/support-center/types';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';

export default function SupportCenterScreen() {
  const { colors } = useTheme();
  const { t } = useTranslation('supportCenter');
  const [searchText, setSearchText] = useState('');
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  // FAQ data using translations
  const faqData: FAQItem[] = [
    {
      id: '1',
      question: t('faqs.resetPassword.question' as any),
      answer: t('faqs.resetPassword.answer' as any),
    },
    {
      id: '2',
      question: t('faqs.updateAccountInfo.question' as any),
      answer: t('faqs.updateAccountInfo.answer' as any),
    },
    {
      id: '3',
      question: t('faqs.technicalIssues.question' as any),
      answer: t('faqs.technicalIssues.answer' as any),
    },
    {
      id: '4',
      question: t('faqs.deleteAccount.question' as any),
      answer: t('faqs.deleteAccount.answer' as any),
    },
    {
      id: '5',
      question: t('faqs.appUpdates.question' as any),
      answer: t('faqs.appUpdates.answer' as any),
    },
  ];

  const filteredFAQs = useMemo(() => {
    if (!searchText.trim()) {
      return faqData;
    }
    return faqData.filter(
      item =>
        item.question.toLowerCase().includes(searchText.toLowerCase()) ||
        item.answer.toLowerCase().includes(searchText.toLowerCase()),
    );
  }, [searchText]);

  const handleToggle = (id: string) => {
    const newExpandedItems = new Set(expandedItems);
    if (newExpandedItems.has(id)) {
      newExpandedItems.delete(id);
    } else {
      newExpandedItems.add(id);
    }
    setExpandedItems(newExpandedItems);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView style={{ flex: 1 }}>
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
            placeholder={t('searchPlaceholder' as any)}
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
