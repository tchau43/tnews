import React, { useState, useEffect } from 'react';
import { ScrollView, Pressable } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { FontSize } from '@/theme/fonts';
import Checkbox from '@/assets/icons/svg/Checkbox';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { languageStorage, type Language } from '@/storage/languageStorage';

interface LanguageOption {
  code: Language;
}

const languages: LanguageOption[] = [{ code: 'en' }, { code: 'vi' }] as const;

export default function LanguageScreen() {
  const { colors } = useTheme();
  const { i18n, t } = useTranslation('language');
  const insets = useSafeAreaInsets();
  
  const getInitialLanguage = (): Language => {
    const storedLanguage = languageStorage.getLanguage();
    if (storedLanguage) {
      return storedLanguage;
    }
    
    const resolved = ((i18n.resolvedLanguage ?? i18n.language) || 'en').split('-')[0];
    const supported = languages.map(l => l.code) as Language[];
    return supported.includes(resolved as Language) ? (resolved as Language) : 'en';
  };
  
  const [selectedLanguage, setSelectedLanguage] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    const storedLanguage = languageStorage.getLanguage();
    if (storedLanguage && storedLanguage !== selectedLanguage) {
      setSelectedLanguage(storedLanguage);
    }
  }, []);

  useEffect(() => {
    const handler = (lng: string) => {
      if (lng === 'en' || lng === 'vi') {
        setSelectedLanguage(lng as Language);
      }
    };
    i18n.on('languageChanged', handler);
    return () => i18n.off('languageChanged', handler);
  }, [i18n]);

  const handleLanguageSelect = (languageCode: Language) => {
    if (languageCode === selectedLanguage) return;
    languageStorage.setLanguage(languageCode);
    i18n.changeLanguage(languageCode);
    // state will sync via languageChanged listener
  };

  return (
    <Box flex={1} bgColor={colors.surface} pb={insets.bottom}>
      <ScrollView style={{ flex: 1 }}>
        <Box
          mx={24}
          px={16}
          pt={16}
          backgroundColor={colors.background}
          borderRadius={16}
          accessibilityRole='radiogroup'
        >
          <Box >
            <Text
              fontSize={FontSize.SMALL}
              color={colors.textSecondary}
              fontWeight='medium'
            >
              {t('title')}
            </Text>
            
            {languages.map((language, index) => (
              <Box key={language.code}>
                <Pressable
                  onPress={() => handleLanguageSelect(language.code)}
                  accessibilityRole='radio'
                  accessibilityState={{ selected: selectedLanguage === language.code }}
                  accessibilityLabel={t(`languages.${language.code}.nativeName`)}
                  style={({ pressed }) => ({
                    opacity: pressed ? 0.7 : 1,
                  })}
                >
                  <Box
                    flexDirection="row"
                    alignItems="center"
                    justifyContent="space-between"
                    py={16}
                    // gap={16}
                  >
                    <Box flex={1} my={8}>
                      <Text
                        fontSize={FontSize.LARGE}
                        color={colors.text}
                        fontWeight='medium'
                      >
                        {t(`languages.${language.code}.nativeName`)}
                      </Text>
                    </Box>
                    
                    <Checkbox
                      size={24}
                      checked={selectedLanguage === language.code}
                      fillColor={colors.primary}
                      strokeColor={selectedLanguage === language.code ? colors.primary : ""}
                      checkColor="white"
                    />
                  </Box>
                </Pressable>
                
                {index < languages.length - 1 && (
                  <Box
                    height={1}
                    backgroundColor={colors.border}
                    // mx={0}
                  />
                )}
              </Box>
            ))}
          </Box>
        </Box>
      </ScrollView>
    </Box>
  );
}