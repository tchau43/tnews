import React, { useState, useMemo, useCallback } from 'react';
import { ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { FAQAccordion } from '@/features/account/support-center/components/FAQAccordion';
import { SearchBar } from '@/features/account/support-center/components/SearchBar';
import type { FAQItem } from '@/features/account/support-center/types';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';

export default function SupportCenterScreen() {
  const { colors } = useTheme();
  const { t, i18n } = useTranslation('supportCenter');
  const { bottom } = useSafeAreaInsets();
  const [searchText, setSearchText] = useState('');
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const faqData: FAQItem[] = useMemo(
    () => [
      {
        id: 'resetPassword',
        question: t('faqs.resetPassword.question'),
        answer: t('faqs.resetPassword.answer'),
      },
      {
        id: 'updateAccountInfo',
        question: t('faqs.updateAccountInfo.question'),
        answer: t('faqs.updateAccountInfo.answer'),
      },
      {
        id: 'technicalIssues',
        question: t('faqs.technicalIssues.question'),
        answer: t('faqs.technicalIssues.answer'),
      },
      {
        id: 'deleteAccount',
        question: t('faqs.deleteAccount.question'),
        answer: t('faqs.deleteAccount.answer'),
      },
      {
        id: 'appUpdates',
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
    const toKey = (s: string) =>
      s
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLocaleLowerCase(i18n.language);
    const q = toKey(searchText.trim());
    return faqData.filter(item => {
      const question = toKey(item.question);
      const answer = toKey(item.answer);
      return question.includes(q) || answer.includes(q);
    });
  }, [searchText, faqData, i18n.language]);

  const handleToggle = useCallback((id: string) => {
    setExpandedItems(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  return (
    <Box flex={1} bgColor={colors.surface} pb={bottom}>
      <ScrollView
        style={{ flex: 1 }}
        keyboardShouldPersistTaps='handled'
        contentContainerStyle={{ paddingBottom: bottom + 16 }}
      >
        <Box pt={4} px={20}>
          <SearchBar
            value={searchText}
            onChangeText={setSearchText}
            placeholder={t('searchPlaceholder')}
          />

          <Box mt={8}>
            {filteredFAQs.map((item, index) => (
              <FAQAccordion
                key={item.id}
                item={item}
                isExpanded={expandedItems.has(item.id)}
                onToggle={handleToggle}
                isLast={index === filteredFAQs.length - 1}
                searchText={searchText}
              />
            ))}
            {filteredFAQs.length === 0 && (
              <Box mt={16} alignItems="center">
                {/* Uses defaultValue to avoid hard dependency on a new key */}
                <Text>
                  {t('noResults', { defaultValue: 'No results found' })}
                </Text>
              </Box>
            )}
          </Box>
        </Box>
      </ScrollView>
    </Box>
  );
}
