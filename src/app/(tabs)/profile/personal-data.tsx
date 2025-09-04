import React from 'react';
import { StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { useForm } from 'react-hook-form';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@react-navigation/native';
import { Feather } from '@expo/vector-icons';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import TextField from '@/components/common/TextField/TextField';
import Input from '@/components/common/TextField/Input';
import Button from '@/components/common/Button/Button';
import { FontSize } from '@/theme/fonts';

type PersonalDataForm = {
  fullName: string;
  phoneNumber: string;
  email: string;
  dateOfBirth: string;
  gender: string;
};

export default function PersonalDataScreen() {
  const router = useRouter();
  const { top, bottom } = useSafeAreaInsets();
  const { colors } = useTheme();

  const { control, handleSubmit, setValue, watch } = useForm<PersonalDataForm>({
    defaultValues: {
      fullName: 'John Doe',
      phoneNumber: '(409) 238-6238',
      email: 'johndoe@example.com',
      dateOfBirth: 'December 22, 1987',
      gender: 'Male',
    },
  });

  // Countries data (default Vietnam +84)
  const COUNTRIES = React.useMemo(
    () => [
      { code: 'VN', name: 'Vietnam', dialCode: '+84', flag: '🇻🇳' },
      { code: 'US', name: 'United States', dialCode: '+1', flag: '🇺🇸' },
      { code: 'GB', name: 'United Kingdom', dialCode: '+44', flag: '🇬🇧' },
      { code: 'JP', name: 'Japan', dialCode: '+81', flag: '🇯🇵' },
      { code: 'KR', name: 'South Korea', dialCode: '+82', flag: '🇰🇷' },
      { code: 'SG', name: 'Singapore', dialCode: '+65', flag: '🇸🇬' },
      { code: 'TH', name: 'Thailand', dialCode: '+66', flag: '🇹🇭' },
      { code: 'ID', name: 'Indonesia', dialCode: '+62', flag: '🇮🇩' },
      { code: 'MY', name: 'Malaysia', dialCode: '+60', flag: '🇲🇾' },
      { code: 'PH', name: 'Philippines', dialCode: '+63', flag: '🇵🇭' },
      { code: 'AU', name: 'Australia', dialCode: '+61', flag: '🇦🇺' },
      { code: 'DE', name: 'Germany', dialCode: '+49', flag: '🇩🇪' },
      { code: 'FR', name: 'France', dialCode: '+33', flag: '🇫🇷' },
      { code: 'IN', name: 'India', dialCode: '+91', flag: '🇮🇳' },
      { code: 'CN', name: 'China', dialCode: '+86', flag: '🇨🇳' },
      { code: 'CA', name: 'Canada', dialCode: '+1', flag: '🇨🇦' },
      { code: 'BR', name: 'Brazil', dialCode: '+55', flag: '🇧🇷' },
      { code: 'RU', name: 'Russia', dialCode: '+7', flag: '🇷🇺' },
      { code: 'ES', name: 'Spain', dialCode: '+34', flag: '🇪🇸' },
      { code: 'IT', name: 'Italy', dialCode: '+39', flag: '🇮🇹' },
      { code: 'SE', name: 'Sweden', dialCode: '+46', flag: '🇸🇪' },
      { code: 'NO', name: 'Norway', dialCode: '+47', flag: '🇳🇴' },
      { code: 'FI', name: 'Finland', dialCode: '+358', flag: '🇫🇮' },
      { code: 'NL', name: 'Netherlands', dialCode: '+31', flag: '🇳🇱' },
      { code: 'CH', name: 'Switzerland', dialCode: '+41', flag: '🇨🇭' },
      { code: 'DK', name: 'Denmark', dialCode: '+45', flag: '🇩🇰' },
      { code: 'NZ', name: 'New Zealand', dialCode: '+64', flag: '🇳🇿' },
      { code: 'AE', name: 'UAE', dialCode: '+971', flag: '🇦🇪' },
      { code: 'SA', name: 'Saudi Arabia', dialCode: '+966', flag: '🇸🇦' },
      { code: 'ZA', name: 'South Africa', dialCode: '+27', flag: '🇿🇦' },
    ],
    []
  );
  const [selectedCountry, setSelectedCountry] = React.useState(
    COUNTRIES.find(c => c.code === 'VN') || COUNTRIES[0]
  );
  const [showCountryDropdown, setShowCountryDropdown] = React.useState(false);
  const [showGenderDropdown, setShowGenderDropdown] = React.useState(false);
  const genderValue = watch('gender');

  const onSubmit = (data: PersonalDataForm) => {
    console.log('submit personal data', data);
  };

  return (
    <Box style={[styles.screen, { backgroundColor: colors.surface }]}>
      {/* Header */}
      <Box
        pt={top}
        pb={16}
        px={20}
        style={[styles.header, { backgroundColor: colors.surface }]}
      >
        <TouchableOpacity
          onPress={() => router.back()}
          style={[styles.backButton, { backgroundColor: colors.background }]}
        >
          <Feather name="arrow-left" size={22} color={colors.text} />
        </TouchableOpacity>
        <Text
          fontSize={FontSize.EXTRA_LARGE}
          fontWeight="bold"
          color={colors.text}
        >
          Personal Data
        </Text>
        <Box style={styles.headerSpacer} />
      </Box>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Avatar */}
        <Box alignItems="center" mt={8} mb={8}>
          <Box style={[styles.avatarWrap, { backgroundColor: colors.border }]}>
            <Image
              source={{
                uri: 'https://via.placeholder.com/160/808080/FFFFFF?text=JD',
              }}
              style={styles.avatar}
              resizeMode="cover"
            />
          </Box>
        </Box>

        {/* Full Name */}
        <Box style={styles.fieldContainer}>
          <Text
            fontSize={FontSize.MEDIUM}
            color={colors.text}
            style={{ marginBottom: -10 }}
          >
            Full Name
          </Text>
          <Input
            innerInputWrapper={{
              backgroundColor: colors.background,
            }}
            as={TextField}
            control={control}
            name="fullName"
            placeholder="Enter your full name"
          />
        </Box>

        {/* Phone Number */}
        <Box style={styles.fieldContainer}>
          <Text
            fontSize={FontSize.MEDIUM}
            color={colors.text}
            style={{ marginBottom: -10 }}
          >
            Phone Number
          </Text>
          <Box style={styles.phoneContainer}>
            <Box
              style={[
                styles.dropdownAnchor,
                showCountryDropdown && styles.dropdownActive,
              ]}
            >
              <TouchableOpacity
                onPress={() => {
                  setShowCountryDropdown(v => {
                    const next = !v;
                    if (next) setShowGenderDropdown(false);
                    return next;
                  });
                }}
                activeOpacity={0.8}
                style={[
                  styles.countryCode,
                  {
                    backgroundColor: colors.background,
                    borderColor: colors.border,
                  },
                ]}
              >
                <Text fontSize={FontSize.MEDIUM} color={colors.text}>
                  {selectedCountry.flag} {selectedCountry.dialCode}
                </Text>
                <Feather
                  name="chevron-down"
                  size={16}
                  color={colors.textSecondary}
                />
              </TouchableOpacity>
              {showCountryDropdown ? (
                <Box
                  style={[
                    styles.dropdownMenu,
                    {
                      backgroundColor: colors.surface,
                      borderColor: colors.border,
                      minWidth: 260,
                      marginTop: -32,
                    },
                  ]}
                >
                  <ScrollView
                    style={{ maxHeight: 300 }}
                    showsVerticalScrollIndicator={true}
                  >
                    {COUNTRIES.map(country => (
                      <TouchableOpacity
                        key={country.code}
                        style={styles.dropdownItem}
                        onPress={() => {
                          setSelectedCountry(country);
                          setShowCountryDropdown(false);
                        }}
                      >
                        <Text fontSize={FontSize.MEDIUM}>
                          {country.flag} {country.name} ({country.dialCode})
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </Box>
              ) : null}
            </Box>
            <Box style={styles.phoneInput}>
              <Input
                innerInputWrapper={{
                  backgroundColor: colors.background,
                }}
                as={TextField}
                control={control}
                name="phoneNumber"
                placeholder="Phone number"
              />
            </Box>
          </Box>
        </Box>

        {/* Email */}
        <Box style={styles.fieldContainer}>
          <Text
            fontSize={FontSize.MEDIUM}
            color={colors.text}
            style={{ marginBottom: -10 }}
          >
            Email Address
          </Text>
          <Input
            innerInputWrapper={{
              backgroundColor: colors.background,
            }}
            as={TextField}
            control={control}
            name="email"
            placeholder="Enter your email"
            keyboardType="email-address"
          />
        </Box>

        {/* DOB */}
        <Box style={styles.fieldContainer}>
          <Text
            fontSize={FontSize.MEDIUM}
            color={colors.text}
            style={{ marginBottom: -10 }}
          >
            Date of Birth
          </Text>
          <Input
            innerInputWrapper={{
              backgroundColor: colors.background,
            }}
            as={TextField}
            control={control}
            name="dateOfBirth"
            placeholder="Select date of birth"
          />
        </Box>

        {/* Gender */}
        <Box style={styles.fieldContainer}>
          <Text
            fontSize={FontSize.MEDIUM}
            color={colors.text}
            style={{ marginBottom: 4 }}
          >
            Gender
          </Text>
          <Box
            style={[
              styles.dropdownAnchor,
              showGenderDropdown && styles.dropdownActive,
            ]}
          >
            <TouchableOpacity
              onPress={() => {
                setShowGenderDropdown(v => {
                  const next = !v;
                  if (next) setShowCountryDropdown(false);
                  return next;
                });
              }}
              activeOpacity={0.8}
              style={[
                styles.genderContainer,
                {
                  backgroundColor: colors.background,
                  borderColor: colors.border,
                  paddingVertical: 14,
                },
              ]}
            >
              <Text fontSize={FontSize.MEDIUM} color={colors.text}>
                {genderValue || 'Select gender'}
              </Text>
              <Feather
                name="chevron-down"
                size={16}
                color={colors.textSecondary}
              />
            </TouchableOpacity>
            {showGenderDropdown ? (
              <Box
                style={[
                  styles.dropdownMenu,
                  {
                    backgroundColor: colors.surface,
                    borderColor: colors.border,
                    minWidth: 200,
                  },
                ]}
              >
                {['Male', 'Female'].map(option => (
                  <TouchableOpacity
                    key={option}
                    style={styles.dropdownItem}
                    onPress={() => {
                      setValue('gender', option as any);
                      setShowGenderDropdown(false);
                    }}
                  >
                    <Text fontSize={FontSize.MEDIUM}>{option}</Text>
                  </TouchableOpacity>
                ))}
              </Box>
            ) : null}
          </Box>
        </Box>
        {/* Save Button */}
        <Box mt={24} px={20} mb={bottom + 16}>
          <Button
            variant="custom"
            onPress={handleSubmit(onSubmit)}
            style={{
              backgroundColor: colors.primary,
              borderRadius: 40,
              paddingVertical: 8,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text
              color={colors.onPrimary}
              fontSize={FontSize.LARGE}
              fontWeight="bold"
              style={{ backgroundColor: 'transparent' }} // Thêm dòng này để loại bỏ màu nền
            >
              Save Changes
            </Text>
          </Button>
        </Box>
      </ScrollView>
    </Box>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerSpacer: {
    width: 40,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  avatarWrap: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fieldContainer: {
    flexDirection: 'column',
    // gap: 0,
    // marginBottom: 16,
  },
  phoneContainer: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  countryCode: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 14,
    borderRadius: 8,
    borderWidth: 1,
    gap: 8,
    minWidth: 90,
  },
  phoneInput: {
    flex: 1,
  },
  genderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    // paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
  },
  dropdownMenu: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    marginTop: 0,
    borderWidth: 1,
    borderRadius: 8,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    zIndex: 1000,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
  },
  dropdownItem: {
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  dropdownAnchor: {
    position: 'relative',
    zIndex: 999,
  },
  dropdownActive: {
    zIndex: 2000,
  },
});
