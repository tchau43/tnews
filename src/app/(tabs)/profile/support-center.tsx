import React, { useState, useMemo } from 'react';
import { View, ScrollView, SafeAreaView } from 'react-native';
import { Text } from '@/components/common/Text/Text';
import {
  FAQAccordion,
  SearchBar,
  FAQItem,
} from '@/features/support-center/types';
import { useTheme } from '@react-navigation/native';

// Sample FAQ data
const faqData: FAQItem[] = [
  {
    id: '1',
    question: 'How do I reset my password?',
    answer:
      'To reset your password:\n1. Go to the login screen\n2. Tap "Forgot Password"\n3. Enter your email address\n4. Check your email for reset instructions\n5. Follow the link to create a new password',
  },
  {
    id: '2',
    question: 'How can I update my account information?',
    answer:
      'To update your account information (like email, phone number, or password):\n1. Open your profile settings from the main menu\n2. Select "Edit Profile"\n3. Update your details and save changes\n\nYour account will be updated immediately, and you\'ll be notified if anything is changed.',
  },
  {
    id: '3',
    question: 'What should I do if I experience a technical issue?',
    answer:
      'If you encounter technical issues:\n1. Try closing and reopening the app\n2. Check your internet connection\n3. Restart your device\n4. Update the app to the latest version\n5. Contact our support team if the issue persists',
  },
  {
    id: '4',
    question: 'How do I delete my account?',
    answer:
      'To delete your account:\n1. Go to Profile Settings\n2. Scroll down to "Account Management"\n3. Tap "Delete Account"\n4. Confirm your decision\n\nNote: This action cannot be undone and all your data will be permanently removed.',
  },
  {
    id: '5',
    question: 'Where can I find the latest updates on app features?',
    answer:
      'You can find the latest updates:\n1. In the app\'s "What\'s New" section\n2. On our official website\n3. Through push notifications\n4. In the app store description\n5. Follow our social media channels for announcements',
  },
];

export default function SupportCenterScreen() {
  const { colors } = useTheme();
  const [searchText, setSearchText] = useState('');
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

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
        <View style={{ paddingTop: 20 }}>
          {/* <Text
            fontSize={24}
            fontWeight='bold'
            color={colors.text}
            style={{ textAlign: 'center', marginBottom: 8 }}
          >
            Support Center
          </Text> */}

          <SearchBar
            value={searchText}
            onChangeText={setSearchText}
            placeholder='Search your problems'
          />

          <View style={{ marginTop: 8 }}>
            {filteredFAQs.map(item => (
              <FAQAccordion
                key={item.id}
                item={item}
                isExpanded={expandedItems.has(item.id)}
                onToggle={handleToggle}
              />
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
