/* eslint-disable react-native/no-inline-styles */
/* eslint-disable react/no-unescaped-entities */
import React, { useRef } from 'react';
import { ScrollView, Linking, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Box } from '@/components/common/Layout/Box';
import { Text } from '@/components/common/Text/Text';
import { useTheme } from '@react-navigation/native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { FontSize } from '@/theme/fonts';

export default function TermPrivacyScreen() {
  const { colors } = useTheme();
  const navigation = useNavigation();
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
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.surface }}>
      <ScrollView
        ref={scrollViewRef}
        contentContainerStyle={{ marginHorizontal: 24, marginTop: 20 }}
      >
        <Text
          fontSize={14}
          style={{ marginBottom: 16, color: colors.textSecondary }}
        >
          This Privacy Notice for TEASER., JSC (
          <Text color={colors.primary} fontWeight='medium'>
            "we"
          </Text>
          ,{' '}
          <Text color={colors.primary} fontWeight='medium'>
            "us"
          </Text>
          , or{' '}
          <Text color={colors.primary} fontWeight='medium'>
            "our"
          </Text>
          ), describes how and why we might access, collect, store, use, and/or
          share (
          <Text color={colors.primary} fontWeight='medium'>
            "process"
          </Text>
          ) your personal information when you use our services (
          <Text color={colors.primary} fontWeight='medium'>
            "Services"
          </Text>
          ), including when you:
        </Text>
        <Box mb={16}>
          <Box flexDirection='row' alignItems='flex-start' mb={8}>
            <Text
              fontSize={14}
              style={{ marginRight: 6, color: colors.textSecondary }}
            >
              •
            </Text>
            <Text
              fontSize={14}
              style={{ flex: 1, color: colors.textSecondary }}
            >
              Visit our website at{' '}
              <Text
                color={colors.primary}
                fontWeight='medium'
                onPress={() => Linking.openURL('https://teasersoftware.com')}
                style={{ textDecorationLine: 'underline' }}
              >
                https://teasersoftware.com
              </Text>{' '}
              or any website of ours that links to this Privacy Notice
            </Text>
          </Box>
          <Box flexDirection='row' alignItems='flex-start' mb={8}>
            <Text
              fontSize={14}
              style={{ marginRight: 6, color: colors.textSecondary }}
            >
              •
            </Text>
            <Text
              fontSize={14}
              style={{ flex: 1, color: colors.textSecondary }}
            >
              Use Web Development, Mobile App Creation, and UI/UX Design. We are
              a global team of tech enthusiasts, designers, and problem-solvers,
              based in Vietnam with worldwide connections. Specializing in Web
              Development, Mobile App Creation, and UI/UX Design, we turn ideas
              into seamless digital experiences that transcend borders and
              industries. Your vision drives us—let's shape the future together.
            </Text>
          </Box>
          <Box flexDirection='row' alignItems='flex-start'>
            <Text
              fontSize={14}
              style={{ marginRight: 6, color: colors.textSecondary }}
            >
              •
            </Text>
            <Text
              fontSize={14}
              style={{ flex: 1, color: colors.textSecondary }}
            >
              Engage with us in other related ways, including any sales,
              marketing, or events
            </Text>
          </Box>
        </Box>
        <Text fontSize={14} style={{ color: colors.textSecondary }}>
          Questions or concerns? Reading this Privacy Notice will help you
          understand your privacy rights and choices. We are responsible for
          making decisions about how your personal information is processed. If
          you do not agree with our policies and practices, please do not use
          our Services. If you still have any questions or concerns, please
          contact us at hello@teasersoftware.com.
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          Last updated February 07, 2022
        </Text>
        <Text
          fontSize={FontSize.EXTRA_LARGE}
          fontWeight='bold'
          style={{ marginTop: 24 }}
          color={colors.primary}
        >
          SUMMARY OF KEY POINTS
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          This summary provides key points from our Privacy Notice, but you can
          find out more details about any of these topics by clicking the link
          following each key point or by using our table of contents below to
          find the section you are looking for.
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          What personal information do we process? When you visit, use, or
          navigate our Services, we may process personal information depending
          on how you interact with us and the Services, the choices you make,
          and the products and features you use. Learn more about personal
          information you disclose to us.
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          Do we process any sensitive personal information? Some of the
          information may be considered "special" or "sensitive" in certain
          jurisdictions, for example your racial or ethnic origins, sexual
          orientation, and religious beliefs. We do not process sensitive
          personal information.
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          Do we collect any information from third parties? We do not collect
          any information from third parties.
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          How do we process your information? We process your information to
          provide, improve, and administer our Services, communicate with you,
          for security and fraud prevention, and to comply with law. We may also
          process your information for other purposes with your consent. We
          process your information only when we have a valid legal reason to do
          so. Learn more about how we process your information.
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          In what situations and with which parties do we share personal
          information? We may share information in specific situations and with
          specific third parties. Learn more about when and with whom we share
          your personal information.
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          How do we keep your information safe? We have adequate organizational
          and technical processes and procedures in place to protect your
          personal information. However, no electronic transmission over the
          internet or information storage technology can be guaranteed to be
          100% secure, so we cannot promise or guarantee that hackers,
          cybercriminals, or other unauthorized third parties will not be able
          to defeat our security and improperly collect, access, steal, or
          modify your information. Learn more about how we keep your information
          safe.
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          What are your rights? Depending on where you are located
          geographically, the applicable privacy law may mean you have certain
          rights regarding your personal information. Learn more about your
          privacy rights.
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          How do you exercise your rights? The easiest way to exercise your
          rights is by submitting a data subject access request, or by
          contacting us. We will consider and act upon any request in accordance
          with applicable data protection laws.
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          Want to learn more about what we do with any information we collect?
          Review the Privacy Notice in full.
        </Text>
        <Text
          fontSize={FontSize.EXTRA_LARGE}
          fontWeight='bold'
          style={{ marginTop: 24 }}
          color={colors.primary}
        >
          TABLE OF CONTENTS
        </Text>

        <Box style={{ marginTop: 16 }}>
          {[
            {
              num: 1,
              title: 'WHAT INFORMATION DO WE COLLECT?',
              key: 'section1',
            },
            {
              num: 2,
              title: 'HOW DO WE PROCESS YOUR INFORMATION?',
              key: 'section2',
            },
            {
              num: 3,
              title:
                'WHAT LEGAL BASES DO WE RELY ON TO PROCESS YOUR PERSONAL INFORMATION?',
              key: 'section3',
            },
            {
              num: 4,
              title:
                'WHEN AND WITH WHOM DO WE SHARE YOUR PERSONAL INFORMATION?',
              key: 'section4',
            },
            {
              num: 5,
              title: 'DO WE USE COOKIES AND OTHER TRACKING TECHNOLOGIES?',
              key: 'section5',
            },
            {
              num: 6,
              title: 'HOW LONG DO WE KEEP YOUR INFORMATION?',
              key: 'section6',
            },
            {
              num: 7,
              title: 'HOW DO WE KEEP YOUR INFORMATION SAFE?',
              key: 'section7',
            },
            {
              num: 8,
              title: 'DO WE COLLECT INFORMATION FROM MINORS?',
              key: 'section8',
            },
            { num: 9, title: 'WHAT ARE YOUR PRIVACY RIGHTS?', key: 'section9' },
            {
              num: 10,
              title: 'CONTROLS FOR DO-NOT-TRACK FEATURES',
              key: 'section10',
            },
            {
              num: 11,
              title: 'DO UNITED STATES RESIDENTS HAVE SPECIFIC PRIVACY RIGHTS?',
              key: 'section11',
            },
            {
              num: 12,
              title: 'DO WE MAKE UPDATES TO THIS NOTICE?',
              key: 'section12',
            },
            {
              num: 13,
              title: 'HOW CAN YOU CONTACT US ABOUT THIS NOTICE?',
              key: 'section13',
            },
            {
              num: 14,
              title:
                'HOW CAN YOU REVIEW, UPDATE, OR DELETE THE DATA WE COLLECT FROM YOU?',
              key: 'section14',
            },
          ].map((item, index) => (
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
                fontSize={14}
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
            style={{ marginTop: 24 }}
            color={colors.primary}
          >
            1. WHAT INFORMATION DO WE COLLECT?
          </Text>
        </Box>

        <Text fontSize={16} fontWeight='bold' style={{ marginTop: 16 }}>
          Personal information you disclose to us
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          In Short: We collect personal information that you provide to us.
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          We collect personal information that you voluntarily provide to us
          when you express an interest in obtaining information about us or our
          products and Services, when you participate in activities on the
          Services, or otherwise when you contact us.
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          Personal Information Provided by You. The personal information that we
          collect depends on the context of your interactions with us and the
          Services, the choices you make, and the products and features you use.
          The personal information we collect may include the following:
        </Text>
        <Box mt={8}>
          <Box flexDirection='row' alignItems='flex-start' mb={6}>
            <Text
              fontSize={14}
              style={{ marginRight: 6, color: colors.textSecondary }}
            >
              •
            </Text>
            <Text
              fontSize={14}
              style={{ flex: 1, color: colors.textSecondary }}
            >
              names
            </Text>
          </Box>
          <Box flexDirection='row' alignItems='flex-start' mb={6}>
            <Text
              fontSize={14}
              style={{ marginRight: 6, color: colors.textSecondary }}
            >
              •
            </Text>
            <Text
              fontSize={14}
              style={{ flex: 1, color: colors.textSecondary }}
            >
              phone numbers
            </Text>
          </Box>
          <Box flexDirection='row' alignItems='flex-start' mb={6}>
            <Text
              fontSize={14}
              style={{ marginRight: 6, color: colors.textSecondary }}
            >
              •
            </Text>
            <Text
              fontSize={14}
              style={{ flex: 1, color: colors.textSecondary }}
            >
              email addresses
            </Text>
          </Box>
          <Box flexDirection='row' alignItems='flex-start' mb={6}>
            <Text
              fontSize={14}
              style={{ marginRight: 6, color: colors.textSecondary }}
            >
              •
            </Text>
            <Text
              fontSize={14}
              style={{ flex: 1, color: colors.textSecondary }}
            >
              mailing addresses
            </Text>
          </Box>
          <Box flexDirection='row' alignItems='flex-start'>
            <Text
              fontSize={14}
              style={{ marginRight: 6, color: colors.textSecondary }}
            >
              •
            </Text>
            <Text
              fontSize={14}
              style={{ flex: 1, color: colors.textSecondary }}
            >
              contact preferences
            </Text>
          </Box>
        </Box>
        <Text
          fontSize={14}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          Sensitive Information. We do not process sensitive information.
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          All personal information that you provide to us must be true,
          complete, and accurate, and you must notify us of any changes to such
          personal information.
        </Text>

        <Text fontSize={16} fontWeight='bold' style={{ marginTop: 16 }}>
          Information automatically collected
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          In Short: Some information — such as your Internet Protocol (IP)
          address and/or browser and device characteristics — is collected
          automatically when you visit our Services.
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          We automatically collect certain information when you visit, use, or
          navigate the Services. This information does not reveal your specific
          identity (like your name or contact information) but may include
          device and usage information, such as your IP address, browser and
          device characteristics, operating system, language preferences,
          referring URLs, device name, country, location, information about how
          and when you use our Services, and other technical information. This
          information is primarily needed to maintain the security and operation
          of our Services, and for our internal analytics and reporting
          purposes.
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          The information we collect includes:
        </Text>
        <Box mt={8}>
          <Box flexDirection='row' alignItems='flex-start' mb={6}>
            <Text
              fontSize={14}
              style={{ marginRight: 6, color: colors.textSecondary }}
            >
              •
            </Text>
            <Text
              fontSize={14}
              style={{ flex: 1, color: colors.textSecondary }}
            >
              Log and Usage Data. Service-related, diagnostic, usage, and
              performance information our servers automatically collect when you
              access or use our Services and which we record in log files.
            </Text>
          </Box>
          <Box flexDirection='row' alignItems='flex-start' mb={6}>
            <Text
              fontSize={14}
              style={{ marginRight: 6, color: colors.textSecondary }}
            >
              •
            </Text>
            <Text
              fontSize={14}
              style={{ flex: 1, color: colors.textSecondary }}
            >
              Device Data. Information about your computer, phone, tablet, or
              other device you use to access the Services.
            </Text>
          </Box>
          <Box flexDirection='row' alignItems='flex-start'>
            <Text
              fontSize={14}
              style={{ marginRight: 6, color: colors.textSecondary }}
            >
              •
            </Text>
            <Text
              fontSize={14}
              style={{ flex: 1, color: colors.textSecondary }}
            >
              Location Data. Information about your device's location, which can
              be either precise or imprecise. You can opt out via your device
              settings.
            </Text>
          </Box>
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
            color={colors.text}
          >
            2. HOW DO WE PROCESS YOUR INFORMATION?
          </Text>
        </Box>
        <Text
          fontSize={14}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          In Short: We process your information to provide, improve, and
          administer our Services, communicate with you, for security and fraud
          prevention, and to comply with law. We may also process your
          information for other purposes with your consent.
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          We process your personal information for a variety of reasons,
          depending on how you interact with our Services, including:
        </Text>
        <Box mt={8}>
          <Box flexDirection='row' alignItems='flex-start' mb={6}>
            <Text
              fontSize={14}
              style={{ marginRight: 6, color: colors.textSecondary }}
            >
              •
            </Text>
            <Text
              fontSize={14}
              style={{ flex: 1, color: colors.textSecondary }}
            >
              To deliver and facilitate delivery of services to the user.
            </Text>
          </Box>
          <Box flexDirection='row' alignItems='flex-start' mb={6}>
            <Text
              fontSize={14}
              style={{ marginRight: 6, color: colors.textSecondary }}
            >
              •
            </Text>
            <Text
              fontSize={14}
              style={{ flex: 1, color: colors.textSecondary }}
            >
              To enable user-to-user communications.
            </Text>
          </Box>
          <Box flexDirection='row' alignItems='flex-start' mb={6}>
            <Text
              fontSize={14}
              style={{ marginRight: 6, color: colors.textSecondary }}
            >
              •
            </Text>
            <Text
              fontSize={14}
              style={{ flex: 1, color: colors.textSecondary }}
            >
              To send you marketing and promotional communications (per your
              preferences).
            </Text>
          </Box>
          <Box flexDirection='row' alignItems='flex-start' mb={6}>
            <Text
              fontSize={14}
              style={{ marginRight: 6, color: colors.textSecondary }}
            >
              •
            </Text>
            <Text
              fontSize={14}
              style={{ flex: 1, color: colors.textSecondary }}
            >
              To deliver targeted advertising.
            </Text>
          </Box>
          <Box flexDirection='row' alignItems='flex-start'>
            <Text
              fontSize={14}
              style={{ marginRight: 6, color: colors.textSecondary }}
            >
              •
            </Text>
            <Text
              fontSize={14}
              style={{ flex: 1, color: colors.textSecondary }}
            >
              To save or protect an individual's vital interest.
            </Text>
          </Box>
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
            color={colors.text}
          >
            3. WHAT LEGAL BASES DO WE RELY ON TO PROCESS YOUR INFORMATION?
          </Text>
        </Box>
        <Text
          fontSize={14}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          In Short: We only process your personal information when we believe it
          is necessary and we have a valid legal reason to do so under
          applicable law, like with your consent, to comply with laws, to
          provide you with services, to enter into or fulfill our contractual
          obligations, to protect your rights, or to fulfill our legitimate
          business interests.
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          If you are located in the EU, UK, or Canada, the valid legal bases may
          include Consent, Performance of a Contract, Legitimate Interests,
          Legal Obligations, and Vital Interests.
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
            color={colors.text}
          >
            4. WHEN AND WITH WHOM DO WE SHARE YOUR PERSONAL INFORMATION?
          </Text>
        </Box>
        <Text
          fontSize={14}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          In Short: We may share information in specific situations described in
          this section, such as with service providers or in connection with a
          business transfer.
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          Business Transfers. We may share or transfer your information in
          connection with, or during negotiations of, any merger, sale of
          company assets, financing, or acquisition of all or a portion of our
          business to another company.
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
            style={{ marginTop: 24 }}
            color={colors.primary}
          >
            5. DO WE USE COOKIES AND OTHER TRACKING TECHNOLOGIES?
          </Text>
        </Box>
        <Text
          fontSize={14}
          fontWeight='medium'
          style={{ marginTop: 16, color: colors.text }}
        >
          In Short:{' '}
          <Text fontSize={14} style={{ color: colors.textSecondary }}>
            We may use cookies and other tracking technologies to collect and
            store your information.
          </Text>
        </Text>

        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          We may use cookies and similar tracking technologies (like web beacons
          and pixels) to gather information when you interact with our Services.
          Some online tracking technologies help us maintain the security of our
          Services, prevent crashes, fix bugs, save your preferences, and assist
          with basic site functions.
        </Text>

        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          We also permit third parties and service providers to use online
          tracking technologies on our Services for analytics and advertising,
          including to help manage and display advertisements, to tailor
          advertisements to your interests, or to send abandoned shopping cart
          reminders (depending on your communication preferences). The third
          parties and service providers use their technology to provide
          advertising about products and services tailored to your interests
          which may appear either on our Services or on other websites.
        </Text>

        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          To the extent these online tracking technologies are deemed to be a{' '}
          <Text color={colors.primary} fontWeight='medium'>
            "sale"/"sharing"
          </Text>{' '}
          (which includes targeted advertising, as defined under the applicable
          laws) under applicable US state laws, you can opt out of these online
          tracking technologies by submitting a request as described below under
          section{' '}
          <Text color={colors.primary} fontWeight='medium'>
            "DO UNITED STATES RESIDENTS HAVE SPECIFIC PRIVACY RIGHTS?"
          </Text>
        </Text>

        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          Specific information about how we use such technologies and how you
          can refuse certain cookies is set out in our{' '}
          <Text color={colors.primary} fontWeight='medium'>
            Cookie Notice
          </Text>
          .
        </Text>

        <Text
          fontSize={16}
          fontWeight='bold'
          style={{ marginTop: 20, color: colors.text }}
        >
          Google Analytics
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 8, color: colors.textSecondary, lineHeight: 22 }}
        >
          We may share your information with Google Analytics to track and
          analyze the use of the Services. To opt out of being tracked by Google
          Analytics across the Services, visit{' '}
          <Text
            color={colors.primary}
            fontWeight='medium'
            style={{ textDecorationLine: 'underline' }}
            onPress={() =>
              Linking.openURL('https://tools.google.com/dlpage/gaoptout')
            }
          >
            https://tools.google.com/dlpage/gaoptout
          </Text>
          . For more information on the privacy practices of Google, please
          visit the{' '}
          <Text
            color={colors.primary}
            fontWeight='medium'
            style={{ textDecorationLine: 'underline' }}
            onPress={() =>
              Linking.openURL('https://policies.google.com/privacy')
            }
          >
            Google Privacy & Terms page
          </Text>
          .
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
            style={{ marginTop: 24 }}
            color={colors.primary}
          >
            6. HOW LONG DO WE KEEP YOUR INFORMATION?
          </Text>
        </Box>
        <Text
          fontSize={14}
          fontWeight='medium'
          style={{ marginTop: 16, color: colors.text }}
        >
          In Short:{' '}
          <Text fontSize={14} style={{ color: colors.textSecondary }}>
            We keep your information for as long as necessary to fulfill the
            purposes outlined in this Privacy Notice unless otherwise required
            by law.
          </Text>
        </Text>

        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          We will only keep your personal information for as long as it is
          necessary for the purposes set out in this Privacy Notice, unless a
          longer retention period is required or permitted by law (such as tax,
          accounting, or other legal requirements).
        </Text>

        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          When we have no ongoing legitimate business need to process your
          personal information, we will either delete or anonymize such
          information, or, if this is not possible (for example, because your
          personal information has been stored in backup archives), then we will
          securely store your personal information and isolate it from any
          further processing until deletion is possible.
        </Text>

        <Box
          style={{
            backgroundColor: colors.background,
            borderRadius: 8,
            padding: 16,
            marginTop: 16,
            borderLeftWidth: 4,
            borderLeftColor: colors.primary,
          }}
        >
          <Text
            fontSize={14}
            fontWeight='medium'
            style={{ color: colors.text, marginBottom: 8 }}
          >
            📝 Retention Guidelines
          </Text>
          <Box flexDirection='row' alignItems='flex-start' mb={6}>
            <Text
              fontSize={14}
              style={{ marginRight: 6, color: colors.primary }}
            >
              •
            </Text>
            <Text
              fontSize={14}
              style={{ flex: 1, color: colors.textSecondary }}
            >
              <Text fontWeight='medium' color={colors.text}>
                Account Information:
              </Text>{' '}
              Retained while your account is active and for a reasonable period
              thereafter
            </Text>
          </Box>
          <Box flexDirection='row' alignItems='flex-start' mb={6}>
            <Text
              fontSize={14}
              style={{ marginRight: 6, color: colors.primary }}
            >
              •
            </Text>
            <Text
              fontSize={14}
              style={{ flex: 1, color: colors.textSecondary }}
            >
              <Text fontWeight='medium' color={colors.text}>
                Service Data:
              </Text>{' '}
              Retained for the duration necessary to provide our Services
            </Text>
          </Box>
          <Box flexDirection='row' alignItems='flex-start'>
            <Text
              fontSize={14}
              style={{ marginRight: 6, color: colors.primary }}
            >
              •
            </Text>
            <Text
              fontSize={14}
              style={{ flex: 1, color: colors.textSecondary }}
            >
              <Text fontWeight='medium' color={colors.text}>
                Legal Compliance:
              </Text>{' '}
              Some data may be retained longer to comply with legal obligations
            </Text>
          </Box>
        </Box>

        {/* 7. HOW DO WE KEEP YOUR INFORMATION SAFE? */}
        <Box
          onLayout={event => {
            sectionRefs.current.section7 = event.nativeEvent.layout.y;
          }}
        >
          <Text
            fontSize={FontSize.EXTRA_LARGE}
            fontWeight='bold'
            style={{ marginTop: 24 }}
            color={colors.primary}
          >
            7. HOW DO WE KEEP YOUR INFORMATION SAFE?
          </Text>
        </Box>
        <Text
          fontSize={14}
          fontWeight='medium'
          style={{ marginTop: 16, color: colors.text }}
        >
          In Short:{' '}
          <Text fontSize={14} style={{ color: colors.textSecondary }}>
            We aim to protect your personal information through a system of
            organizational and technical security measures.
          </Text>
        </Text>

        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          We have implemented appropriate and reasonable technical and
          organizational security measures designed to protect the security of
          any personal information we process. However, despite our safeguards
          and efforts to secure your information, no electronic transmission
          over the Internet or information storage technology can be guaranteed
          to be 100% secure, so we cannot promise or guarantee that hackers,
          cybercriminals, or other unauthorized third parties will not be able
          to defeat our security and improperly collect, access, steal, or
          modify your information.
        </Text>

        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          Although we will do our best to protect your personal information,
          transmission of personal information to and from our Services is at
          your own risk. You should only access the Services within a secure
          environment.
        </Text>

        <Box
          style={{
            backgroundColor: colors.background,
            borderRadius: 8,
            padding: 16,
            marginTop: 16,
            borderLeftWidth: 4,
            borderLeftColor: colors.primary,
          }}
        >
          <Text
            fontSize={14}
            fontWeight='medium'
            style={{ color: colors.text, marginBottom: 12 }}
          >
            🔒 Security Measures We Implement
          </Text>
          <Box flexDirection='row' alignItems='flex-start' mb={8}>
            <Text
              fontSize={14}
              style={{ marginRight: 6, color: colors.primary }}
            >
              •
            </Text>
            <Text
              fontSize={14}
              style={{ flex: 1, color: colors.textSecondary }}
            >
              <Text fontWeight='medium' color={colors.text}>
                Data Encryption:
              </Text>{' '}
              Your data is encrypted both in transit and at rest using
              industry-standard protocols
            </Text>
          </Box>
          <Box flexDirection='row' alignItems='flex-start' mb={8}>
            <Text
              fontSize={14}
              style={{ marginRight: 6, color: colors.primary }}
            >
              •
            </Text>
            <Text
              fontSize={14}
              style={{ flex: 1, color: colors.textSecondary }}
            >
              <Text fontWeight='medium' color={colors.text}>
                Access Controls:
              </Text>{' '}
              Strict access controls ensure only authorized personnel can access
              your information
            </Text>
          </Box>
          <Box flexDirection='row' alignItems='flex-start' mb={8}>
            <Text
              fontSize={14}
              style={{ marginRight: 6, color: colors.primary }}
            >
              •
            </Text>
            <Text
              fontSize={14}
              style={{ flex: 1, color: colors.textSecondary }}
            >
              <Text fontWeight='medium' color={colors.text}>
                Regular Monitoring:
              </Text>{' '}
              Continuous monitoring and security assessments to identify and
              address vulnerabilities
            </Text>
          </Box>
          <Box flexDirection='row' alignItems='flex-start' mb={8}>
            <Text
              fontSize={14}
              style={{ marginRight: 6, color: colors.primary }}
            >
              •
            </Text>
            <Text
              fontSize={14}
              style={{ flex: 1, color: colors.textSecondary }}
            >
              <Text fontWeight='medium' color={colors.text}>
                Staff Training:
              </Text>{' '}
              Regular security training for all employees handling personal
              information
            </Text>
          </Box>
          <Box flexDirection='row' alignItems='flex-start'>
            <Text
              fontSize={14}
              style={{ marginRight: 6, color: colors.primary }}
            >
              •
            </Text>
            <Text
              fontSize={14}
              style={{ flex: 1, color: colors.textSecondary }}
            >
              <Text fontWeight='medium' color={colors.text}>
                Incident Response:
              </Text>{' '}
              Established procedures for responding to security incidents and
              data breaches
            </Text>
          </Box>
        </Box>

        {/* 8. DO WE COLLECT INFORMATION FROM MINORS? */}
        <Box
          onLayout={event => {
            sectionRefs.current.section8 = event.nativeEvent.layout.y;
          }}
        >
          <Text
            fontSize={FontSize.EXTRA_LARGE}
            fontWeight='bold'
            style={{ marginTop: 24 }}
            color={colors.primary}
          >
            8. DO WE COLLECT INFORMATION FROM MINORS?
          </Text>
        </Box>
        <Text
          fontSize={14}
          fontWeight='medium'
          style={{ marginTop: 16, color: colors.text }}
        >
          In Short:{' '}
          <Text fontSize={14} style={{ color: colors.textSecondary }}>
            We do not knowingly collect data from or market to children under 18
            years of age or the equivalent age as specified by law in your
            jurisdiction.
          </Text>
        </Text>

        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          We do not knowingly collect, solicit data from, or market to children
          under 18 years of age or the equivalent age as specified by law in
          your jurisdiction, nor do we knowingly sell such personal information.
          By using the Services, you represent that you are at least 18 or the
          equivalent age as specified by law in your jurisdiction or that you
          are the parent or guardian of such a minor and consent to such minor
          dependent's use of the Services.
        </Text>

        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          If we learn that personal information from users less than 18 years of
          age or the equivalent age as specified by law in your jurisdiction has
          been collected, we will deactivate the account and take reasonable
          measures to promptly delete such data from our records.
        </Text>

        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          If you become aware of any data we may have collected from children
          under age 18 or the equivalent age as specified by law in your
          jurisdiction, please contact us at{' '}
          <Text
            color={colors.primary}
            fontWeight='medium'
            style={{ textDecorationLine: 'underline' }}
            onPress={() => Linking.openURL('mailto:hello@teasersoftware.com')}
          >
            hello@teasersoftware.com
          </Text>
          .
        </Text>

        <Box
          style={{
            backgroundColor: colors.background,
            borderRadius: 8,
            padding: 16,
            marginTop: 16,
            borderLeftWidth: 4,
            borderLeftColor: colors.primary,
          }}
        >
          <Text
            fontSize={14}
            fontWeight='medium'
            style={{ color: colors.text, marginBottom: 8 }}
          >
            👶 Child Protection Policy
          </Text>
          <Text
            fontSize={14}
            style={{ color: colors.textSecondary, lineHeight: 20 }}
          >
            We are committed to protecting the privacy of children. Our Services
            are designed for and intended for use by adults. We encourage
            parents and guardians to monitor their children's online activities
            and to help enforce this policy by instructing their children never
            to provide personal information through our Services without
            permission.
          </Text>
        </Box>

        {/* 9. WHAT ARE YOUR PRIVACY RIGHTS? */}
        <Box
          onLayout={event => {
            sectionRefs.current.section9 = event.nativeEvent.layout.y;
          }}
        >
          <Text
            fontSize={FontSize.EXTRA_LARGE}
            fontWeight='bold'
            style={{ marginTop: 24 }}
            color={colors.primary}
          >
            9. WHAT ARE YOUR PRIVACY RIGHTS?
          </Text>
        </Box>
        <Text
          fontSize={14}
          fontWeight='medium'
          style={{ marginTop: 16, color: colors.text }}
        >
          In Short:{' '}
          <Text fontSize={14} style={{ color: colors.textSecondary }}>
            Depending on your state of residence in the US or in some regions,
            such as the European Economic Area (EEA), United Kingdom (UK),
            Switzerland, and Canada, you have rights that allow you greater
            access to and control over your personal information.
          </Text>
        </Text>

        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          You may review, change, or terminate your account at any time,
          depending on your country, province, or state of residence.
        </Text>

        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          In some regions (like the EEA, UK, Switzerland, and Canada), you have
          certain rights under applicable data protection laws. These may
          include the right (i) to request access and obtain a copy of your
          personal information, (ii) to request rectification or erasure; (iii)
          to restrict the processing of your personal information; (iv) if
          applicable, to data portability; and (v) not to be subject to
          automated decision-making.
        </Text>

        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          If a decision that produces legal or similarly significant effects is
          made solely by automated means, we will inform you, explain the main
          factors, and offer a simple way to request human review. In certain
          circumstances, you may also have the right to object to the processing
          of your personal information. You can make such a request by
          contacting us by using the contact details provided in the section{' '}
          <Text color={colors.primary} fontWeight='medium'>
            "HOW CAN YOU CONTACT US ABOUT THIS NOTICE?"
          </Text>{' '}
          below.
        </Text>

        <Box
          style={{
            backgroundColor: colors.background,
            borderRadius: 8,
            padding: 16,
            marginTop: 16,
            borderLeftWidth: 4,
            borderLeftColor: colors.primary,
          }}
        >
          <Text
            fontSize={14}
            fontWeight='medium'
            style={{ color: colors.text, marginBottom: 12 }}
          >
            ⚖️ Your Rights Include
          </Text>
          <Box flexDirection='row' alignItems='flex-start' mb={8}>
            <Text
              fontSize={14}
              style={{ marginRight: 6, color: colors.primary }}
            >
              •
            </Text>
            <Text
              fontSize={14}
              style={{ flex: 1, color: colors.textSecondary }}
            >
              <Text fontWeight='medium' color={colors.text}>
                Access:
              </Text>{' '}
              Request access to your personal information and how we process it
            </Text>
          </Box>
          <Box flexDirection='row' alignItems='flex-start' mb={8}>
            <Text
              fontSize={14}
              style={{ marginRight: 6, color: colors.primary }}
            >
              •
            </Text>
            <Text
              fontSize={14}
              style={{ flex: 1, color: colors.textSecondary }}
            >
              <Text fontWeight='medium' color={colors.text}>
                Rectification:
              </Text>{' '}
              Request correction of inaccurate or incomplete information
            </Text>
          </Box>
          <Box flexDirection='row' alignItems='flex-start' mb={8}>
            <Text
              fontSize={14}
              style={{ marginRight: 6, color: colors.primary }}
            >
              •
            </Text>
            <Text
              fontSize={14}
              style={{ flex: 1, color: colors.textSecondary }}
            >
              <Text fontWeight='medium' color={colors.text}>
                Erasure:
              </Text>{' '}
              Request deletion of your personal information in certain
              circumstances
            </Text>
          </Box>
          <Box flexDirection='row' alignItems='flex-start' mb={8}>
            <Text
              fontSize={14}
              style={{ marginRight: 6, color: colors.primary }}
            >
              •
            </Text>
            <Text
              fontSize={14}
              style={{ flex: 1, color: colors.textSecondary }}
            >
              <Text fontWeight='medium' color={colors.text}>
                Portability:
              </Text>{' '}
              Request transfer of your data to another service provider
            </Text>
          </Box>
          <Box flexDirection='row' alignItems='flex-start'>
            <Text
              fontSize={14}
              style={{ marginRight: 6, color: colors.primary }}
            >
              •
            </Text>
            <Text
              fontSize={14}
              style={{ flex: 1, color: colors.textSecondary }}
            >
              <Text fontWeight='medium' color={colors.text}>
                Objection:
              </Text>{' '}
              Object to certain types of processing of your personal information
            </Text>
          </Box>
        </Box>

        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          We will consider and act upon any request in accordance with
          applicable data protection laws.
        </Text>

        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          If you are located in the EEA or UK and you believe we are unlawfully
          processing your personal information, you also have the right to
          complain to your{' '}
          <Text color={colors.primary} fontWeight='medium'>
            Member State data protection authority
          </Text>{' '}
          or{' '}
          <Text color={colors.primary} fontWeight='medium'>
            UK data protection authority
          </Text>
          .
        </Text>

        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          If you are located in Switzerland, you may contact the{' '}
          <Text color={colors.primary} fontWeight='medium'>
            Federal Data Protection and Information Commissioner
          </Text>
          .
        </Text>

        <Text
          fontSize={16}
          fontWeight='bold'
          style={{ marginTop: 20, color: colors.text }}
        >
          Withdrawing your consent
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 8, color: colors.textSecondary, lineHeight: 22 }}
        >
          If we are relying on your consent to process your personal
          information, which may be express and/or implied consent depending on
          the applicable law, you have the right to withdraw your consent at any
          time. You can withdraw your consent at any time by contacting us by
          using the contact details provided in the section{' '}
          <Text color={colors.primary} fontWeight='medium'>
            "HOW CAN YOU CONTACT US ABOUT THIS NOTICE?"
          </Text>{' '}
          below.
        </Text>

        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          However, please note that this will not affect the lawfulness of the
          processing before its withdrawal nor, when applicable law allows, will
          it affect the processing of your personal information conducted in
          reliance on lawful processing grounds other than consent.
        </Text>

        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          If you have questions or comments about your privacy rights, you may
          email us at{' '}
          <Text
            color={colors.primary}
            fontWeight='medium'
            style={{ textDecorationLine: 'underline' }}
            onPress={() => Linking.openURL('mailto:hello@teasersoftware.com')}
          >
            hello@teasersoftware.com
          </Text>
          .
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
            style={{ marginTop: 24 }}
            color={colors.primary}
          >
            10. CONTROLS FOR DO-NOT-TRACK FEATURES
          </Text>
        </Box>
        <Text
          fontSize={14}
          fontWeight='medium'
          style={{ marginTop: 16, color: colors.text }}
        >
          In Short:{' '}
          <Text fontSize={14} style={{ color: colors.textSecondary }}>
            Most web browsers and some mobile operating systems include a
            Do-Not-Track ("DNT") feature. We do not currently respond to DNT
            browser signals.
          </Text>
        </Text>

        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          Most web browsers and some mobile operating systems and mobile
          applications include a Do-Not-Track (
          <Text color={colors.primary} fontWeight='medium'>
            "DNT"
          </Text>
          ) feature or setting you can activate to signal your privacy
          preference not to have data about your online browsing activities
          monitored and collected.
        </Text>

        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          At this stage, no uniform technology standard for recognizing and
          implementing DNT signals has been{' '}
          <Text color={colors.primary} fontWeight='medium'>
            finalized
          </Text>
          . As such, we do not currently respond to DNT browser signals or any
          other mechanism that automatically communicates your choice not to be
          tracked online.
        </Text>

        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary, lineHeight: 22 }}
        >
          If a standard for online tracking is adopted that we must follow in
          the future, we will inform you about that practice in a revised
          version of this Privacy Notice.
        </Text>

        <Box
          style={{
            backgroundColor: colors.background,
            borderRadius: 8,
            padding: 16,
            marginTop: 16,
            borderLeftWidth: 4,
            borderLeftColor: colors.primary,
          }}
        >
          <Text
            fontSize={14}
            fontWeight='medium'
            style={{ color: colors.text, marginBottom: 8 }}
          >
            🔕 California DNT Requirements
          </Text>
          <Text
            fontSize={14}
            style={{ color: colors.textSecondary, lineHeight: 20 }}
          >
            California law requires us to let you know how we respond to web
            browser DNT signals. Because there currently is not an industry or
            legal standard for recognizing or honoring DNT signals, we do not
            respond to them at this time.
          </Text>
        </Box>

        <Box
          style={{
            backgroundColor: colors.surface,
            borderRadius: 8,
            padding: 16,
            marginTop: 16,
            borderWidth: 1,
            borderColor: colors.border,
          }}
        >
          <Text
            fontSize={14}
            fontWeight='medium'
            style={{ color: colors.text, marginBottom: 8 }}
          >
            💡 Alternative Privacy Controls
          </Text>
          <Text
            fontSize={14}
            style={{
              color: colors.textSecondary,
              lineHeight: 20,
              marginBottom: 8,
            }}
          >
            While we don't respond to DNT signals, you can still control your
            privacy through:
          </Text>
          <Box flexDirection='row' alignItems='flex-start' mb={6}>
            <Text
              fontSize={14}
              style={{ marginRight: 6, color: colors.primary }}
            >
              •
            </Text>
            <Text
              fontSize={14}
              style={{ flex: 1, color: colors.textSecondary }}
            >
              Browser privacy settings and cookie controls
            </Text>
          </Box>
          <Box flexDirection='row' alignItems='flex-start' mb={6}>
            <Text
              fontSize={14}
              style={{ marginRight: 6, color: colors.primary }}
            >
              •
            </Text>
            <Text
              fontSize={14}
              style={{ flex: 1, color: colors.textSecondary }}
            >
              Opting out of targeted advertising through industry opt-out tools
            </Text>
          </Box>
          <Box flexDirection='row' alignItems='flex-start'>
            <Text
              fontSize={14}
              style={{ marginRight: 6, color: colors.primary }}
            >
              •
            </Text>
            <Text
              fontSize={14}
              style={{ flex: 1, color: colors.textSecondary }}
            >
              Contacting us directly to exercise your privacy rights
            </Text>
          </Box>
        </Box>

        {/* 11. DO UNITED STATES RESIDENTS HAVE SPECIFIC PRIVACY RIGHTS? */}
        <Box
          onLayout={event => {
            sectionRefs.current.section11 = event.nativeEvent.layout.y;
          }}
        >
          <Text
            fontSize={FontSize.EXTRA_LARGE}
            fontWeight='bold'
            style={{ marginTop: 24 }}
            color={colors.primary}
          >
            11. DO UNITED STATES RESIDENTS HAVE SPECIFIC PRIVACY RIGHTS?
          </Text>
        </Box>
        <Text
          fontSize={14}
          fontWeight='bold'
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          In Short:
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          If you are a resident of{' '}
          <Text color={colors.primary}>California</Text>,{' '}
          <Text color={colors.primary}>Colorado</Text>,{' '}
          <Text color={colors.primary}>Connecticut</Text>,{' '}
          <Text color={colors.primary}>Delaware</Text>,{' '}
          <Text color={colors.primary}>Florida</Text>,{' '}
          <Text color={colors.primary}>Indiana</Text>,{' '}
          <Text color={colors.primary}>Iowa</Text>,{' '}
          <Text color={colors.primary}>Kentucky</Text>,{' '}
          <Text color={colors.primary}>Maryland</Text>,{' '}
          <Text color={colors.primary}>Minnesota</Text>,{' '}
          <Text color={colors.primary}>Montana</Text>,{' '}
          <Text color={colors.primary}>Nebraska</Text>,{' '}
          <Text color={colors.primary}>New Hampshire</Text>,{' '}
          <Text color={colors.primary}>New Jersey</Text>,{' '}
          <Text color={colors.primary}>Oregon</Text>,{' '}
          <Text color={colors.primary}>Rhode Island</Text>,{' '}
          <Text color={colors.primary}>Tennessee</Text>,{' '}
          <Text color={colors.primary}>Texas</Text>,{' '}
          <Text color={colors.primary}>Utah</Text>, or{' '}
          <Text color={colors.primary}>Virginia</Text>, you may have the right
          to <Text color={colors.primary}>request access to</Text> and{' '}
          <Text color={colors.primary}>receive details</Text> about the personal
          information we maintain about you and how we have processed it,{' '}
          <Text color={colors.primary}>correct inaccuracies</Text>,{' '}
          <Text color={colors.primary}>get a copy of</Text>, or{' '}
          <Text color={colors.primary}>delete your personal information</Text>.
          You may also have the right to{' '}
          <Text color={colors.primary}>withdraw your consent</Text> to our
          processing of your personal information. These rights may be limited
          in some circumstances by applicable law. More information is provided
          below.
        </Text>

        <Text
          fontSize={16}
          fontWeight='bold'
          style={{ marginTop: 24, color: colors.text }}
        >
          categories of <Text color={colors.primary}>personal information</Text>{' '}
          we collect
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          The table below shows the{' '}
          <Text color={colors.primary}>categories of personal information</Text>{' '}
          we have collected in the past twelve (12) months. The table includes
          illustrative examples of each category and does not reflect the
          personal information we collect from you. For a comprehensive
          inventory of all personal information we process, please refer to the
          section{' '}
          <Text color={colors.primary}>"WHAT INFORMATION DO WE COLLECT?"</Text>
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
              <Text fontSize={14} fontWeight='bold' color={colors.primary}>
                Category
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
              <Text fontSize={14} fontWeight='bold' color={colors.primary}>
                Examples
              </Text>
            </Box>
            <Box style={{ padding: 12, minWidth: 70 }}>
              <Text fontSize={14} fontWeight='bold' color={colors.primary}>
                Collected
              </Text>
            </Box>
          </Box>

          {/* Table Rows */}
          {[
            {
              category: 'A. Identifiers',
              example:
                'Contact details, such as real name, alias, postal address, telephone or mobile contact number, unique personal identifier, online identifier, Internet Protocol address, email address, and account name',
              collected: 'YES',
            },
            {
              category:
                'B. Personal information as defined in the California Customer Records statute',
              example:
                'Name, contact information, education, employment, employment history, and financial information',
              collected: 'YES',
            },
            {
              category:
                'C. Protected classification characteristics under state or federal law',
              example:
                'Gender, age, date of birth, race and ethnicity, national origin, marital status, and other demographic data',
              collected: 'NO',
            },
            {
              category: 'D. Commercial information',
              example:
                'Transaction information, purchase history, financial details, and payment information',
              collected: 'NO',
            },
            {
              category: 'E. Biometric information',
              example: 'Fingerprints and voiceprints',
              collected: 'NO',
            },
            {
              category: 'F. Internet or other similar network activity',
              example:
                'Browsing history, search history, online behavior, interest data, and interactions with our and other websites, applications, systems, and advertisements',
              collected: 'NO',
            },
            {
              category: 'G. Geolocation data',
              example: 'Device location',
              collected: 'NO',
            },
            {
              category: 'H. Audio, electronic, sensory, or similar information',
              example:
                'Images and audio, video or call recordings created in connection with our business activities',
              collected: 'NO',
            },
            {
              category: 'I. Professional or employment-related information',
              example:
                'Business contact details in order to provide you our Services at a business level or job title, work history, and professional qualifications if you apply for a job with us',
              collected: 'NO',
            },
            {
              category: 'J. Education Information',
              example: 'Student records and directory information',
              collected: 'NO',
            },
            {
              category:
                'K. Inferences drawn from collected personal information',
              example:
                "Inferences drawn from any of the collected personal information listed above to create a profile or summary about, for example, an individual's preferences and characteristics",
              collected: 'NO',
            },
            {
              category: 'L. Sensitive personal Information',
              example: '',
              collected: 'NO',
            },
          ].map((row, index) => (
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
                <Text fontSize={14} color={colors.text}>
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
                <Text fontSize={14} color={colors.textSecondary}>
                  {row.example}
                </Text>
              </Box>
              <Box style={{ padding: 12, minWidth: 70, alignItems: 'center' }}>
                <Text
                  fontSize={14}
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
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          We may also collect other personal information outside of these
          categories through instances where you interact with us in person,
          online, or by phone or mail in the context of:
        </Text>
        <Box mt={8}>
          <Box flexDirection='row' alignItems='flex-start' mb={6}>
            <Text
              fontSize={14}
              style={{ marginRight: 6, color: colors.primary }}
            >
              •
            </Text>
            <Text
              fontSize={14}
              style={{ flex: 1, color: colors.textSecondary }}
            >
              <Text color={colors.primary}>
                Receiving help through our customer support channels;
              </Text>
            </Text>
          </Box>
          <Box flexDirection='row' alignItems='flex-start' mb={6}>
            <Text
              fontSize={14}
              style={{ marginRight: 6, color: colors.primary }}
            >
              •
            </Text>
            <Text
              fontSize={14}
              style={{ flex: 1, color: colors.textSecondary }}
            >
              <Text color={colors.primary}>
                Participation in customer surveys or contests; and
              </Text>
            </Text>
          </Box>
          <Box flexDirection='row' alignItems='flex-start'>
            <Text
              fontSize={14}
              style={{ marginRight: 6, color: colors.primary }}
            >
              •
            </Text>
            <Text
              fontSize={14}
              style={{ flex: 1, color: colors.textSecondary }}
            >
              <Text color={colors.primary}>
                Facilitation in the delivery of our Services and to respond to
                your inquiries.
              </Text>
            </Text>
          </Box>
        </Box>

        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          We will use and retain the collected personal information as needed to
          provide the Services or for:
        </Text>
        <Box mt={8}>
          <Box flexDirection='row' alignItems='flex-start' mb={6}>
            <Text
              fontSize={14}
              style={{ marginRight: 6, color: colors.primary }}
            >
              •
            </Text>
            <Text
              fontSize={14}
              style={{ flex: 1, color: colors.textSecondary }}
            >
              <Text color={colors.primary}>Category A</Text> - As long as the
              user has an account with us
            </Text>
          </Box>
          <Box flexDirection='row' alignItems='flex-start'>
            <Text
              fontSize={14}
              style={{ marginRight: 6, color: colors.primary }}
            >
              •
            </Text>
            <Text
              fontSize={14}
              style={{ flex: 1, color: colors.textSecondary }}
            >
              <Text color={colors.primary}>Category B</Text> - As long as the
              user has an account with us
            </Text>
          </Box>
        </Box>

        <Text
          fontSize={16}
          fontWeight='bold'
          style={{ marginTop: 24, color: colors.text }}
        >
          sources of personal information
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          Learn more about the sources of personal information we collect in{' '}
          <Text color={colors.primary}>"WHAT INFORMATION DO WE COLLECT?"</Text>
        </Text>

        <Text
          fontSize={16}
          fontWeight='bold'
          style={{ marginTop: 24, color: colors.text }}
        >
          how we use and share personal information
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          Learn more about how we use your personal information in the section,{' '}
          <Text color={colors.primary}>
            "HOW DO WE PROCESS YOUR INFORMATION?"
          </Text>
        </Text>

        <Text
          fontSize={16}
          fontWeight='bold'
          style={{ marginTop: 16, color: colors.primary }}
        >
          Will your information be shared with anyone else?
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          We may disclose your personal information with our service providers
          pursuant to a written contract between us and each service provider.
          Learn more about how we disclose personal information to in the
          section,{' '}
          <Text color={colors.primary}>
            "WHEN AND WITH WHOM DO WE SHARE YOUR PERSONAL INFORMATION?"
          </Text>
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          We may use your personal information for our own business purposes,
          such as for undertaking internal research for technological
          development and demonstration. This is not considered to be "selling"
          of your personal information.
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          We have not disclosed, sold, or shared any personal information to
          third parties for a business or commercial purpose in the preceding
          twelve (12) months. We will not sell or share personal information in
          the future belonging to website visitors, users, and other consumers.
        </Text>

        <Text
          fontSize={16}
          fontWeight='bold'
          style={{ marginTop: 24, color: colors.text }}
        >
          your rights
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          You have rights under certain US state data protection laws. However,
          these rights are not absolute, and in certain cases, we may decline
          your request as permitted by law. These rights include:
        </Text>
        <Box mt={8}>
          {[
            'Right to know whether or not we are processing your personal data',
            'Right to access your personal data',
            'Right to correct inaccuracies in your personal data',
            'Right to request the deletion of your personal data',
            'Right to obtain a copy of the personal data you previously shared with us',
            'Right to non-discrimination for exercising your rights',
            'Right to opt out of the processing of your personal data if it is used for targeted advertising (or sharing as defined under California\'s privacy law), the sale of personal data, or profiling in furtherance of decisions that produce legal or similarly significant effects ("profiling")',
          ].map((right, index) => (
            <Box key={index} flexDirection='row' alignItems='flex-start' mb={6}>
              <Text
                fontSize={14}
                style={{ marginRight: 6, color: colors.primary }}
              >
                •
              </Text>
              <Text
                fontSize={14}
                style={{ flex: 1, color: colors.textSecondary }}
              >
                <Text color={colors.primary}>{right}</Text>
              </Text>
            </Box>
          ))}
        </Box>

        <Text
          fontSize={14}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          Depending upon the state where you live, you may also have the
          following rights:
        </Text>
        <Box mt={8}>
          {[
            'Right to access the categories of personal data being processed (as permitted by applicable law, including the privacy law in Minnesota)',
            'Right to obtain a list of the categories of third parties to which we have disclosed personal data (as permitted by applicable law, including the privacy law in California, Delaware, and Maryland)',
            'Right to obtain a list of specific third parties to which we have disclosed personal data (as permitted by applicable law, including the privacy law in Minnesota and Oregon)',
            'Right to review, understand, question, and correct how personal data has been profiled (as permitted by applicable law, including the privacy law in Minnesota)',
            'Right to limit use and disclosure of sensitive personal data (as permitted by applicable law, including the privacy law in California)',
            'Right to opt out of the collection of sensitive data and personal data collected through the operation of a voice or facial recognition feature (as permitted by applicable law, including the privacy law in Florida)',
          ].map((right, index) => (
            <Box key={index} flexDirection='row' alignItems='flex-start' mb={6}>
              <Text
                fontSize={14}
                style={{ marginRight: 6, color: colors.primary }}
              >
                •
              </Text>
              <Text
                fontSize={14}
                style={{ flex: 1, color: colors.textSecondary }}
              >
                <Text color={colors.primary}>{right}</Text>
              </Text>
            </Box>
          ))}
        </Box>

        <Text
          fontSize={16}
          fontWeight='bold'
          style={{ marginTop: 24, color: colors.text }}
        >
          how to exercise your rights
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          To exercise these rights, you can contact us by submitting a{' '}
          <Text color={colors.primary}>data subject access request</Text>, by
          emailing us at{' '}
          <Text
            color={colors.primary}
            style={{ textDecorationLine: 'underline' }}
            onPress={() => Linking.openURL('mailto:hello@teasersoftware.com')}
          >
            hello@teasersoftware.com
          </Text>
          , by visiting{' '}
          <Text
            color={colors.primary}
            style={{ textDecorationLine: 'underline' }}
            onPress={() =>
              Linking.openURL('https://teasersoftware.com/contact')
            }
          >
            https://teasersoftware.com/contact
          </Text>
          , or by referring to the contact details at the bottom of this
          document.
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          Under certain US state data protection laws, you can designate an
          authorized agent to make a request on your behalf. We may deny a
          request from an authorized agent that does not submit proof that they
          have been validly authorized to act on your behalf in accordance with
          applicable laws.
        </Text>

        <Text
          fontSize={16}
          fontWeight='bold'
          style={{ marginTop: 24, color: colors.text }}
        >
          request verification
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          Upon receiving your request, we will need to verify your identity to
          determine you are the same person about whom we have the information
          in our system. We will only use personal information provided in your
          request to verify your identity or authority to make the request.
          However, if we cannot verify your identity from the information
          already maintained by us, we may request that you provide additional
          information for the purposes of verifying your identity and for
          security or fraud-prevention purposes.
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          If you submit the request through an authorized agent, we may need to
          collect additional information to verify your identity before
          processing your request and the agent will need to provide a written
          and signed permission from you to submit such request on your behalf.
        </Text>

        <Text
          fontSize={16}
          fontWeight='bold'
          style={{ marginTop: 24, color: colors.text }}
        >
          appeals
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          Under certain US state data protection laws, if we decline to take
          action regarding your request, you may appeal our decision by emailing
          us at{' '}
          <Text
            color={colors.primary}
            style={{ textDecorationLine: 'underline' }}
            onPress={() => Linking.openURL('mailto:hello@teasersoftware.com')}
          >
            hello@teasersoftware.com
          </Text>
          . We will inform you in writing of any action taken or not taken in
          response to the appeal, including a written explanation of the reasons
          for the decisions. If your appeal is denied, you may submit a
          complaint to your state attorney general.
        </Text>

        <Text
          fontSize={16}
          fontWeight='bold'
          style={{ marginTop: 24, color: colors.text }}
        >
          california "shine the light" law
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          California Civil Code Section 1798.83, also known as the "Shine The
          Light" law, permits our users who are California residents to request
          and obtain from us, once a year and free of charge, information about
          categories of personal information (if any) we disclosed to third
          parties for direct marketing purposes and the names and addresses of
          all third parties with which we shared personal information in the
          immediately preceding calendar year. If you are a California resident
          and would like to make such a request, please submit your request in
          writing to us by using the contact details provided in the section{' '}
          <Text color={colors.primary}>
            "HOW CAN YOU CONTACT US ABOUT THIS NOTICE?"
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
            style={{ marginTop: 24 }}
            color={colors.primary}
          >
            12. DO WE MAKE UPDATES TO THIS NOTICE?
          </Text>
        </Box>
        <Text
          fontSize={14}
          fontWeight='bold'
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          In Short:
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          Yes, we will update this notice as necessary to stay compliant with
          relevant laws.
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          We may update this Privacy Notice from time to time. The updated
          version will be indicated by an updated "Revised" date at the top of
          this Privacy Notice. If we make material changes to this Privacy
          Notice, we may notify you either by prominently posting a notice of
          such changes or by directly sending you a notification. We encourage
          you to review this Privacy Notice frequently to be informed of how we
          are protecting your information.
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
            style={{ marginTop: 24 }}
            color={colors.primary}
          >
            13. HOW CAN YOU CONTACT US ABOUT THIS NOTICE?
          </Text>
        </Box>
        <Text
          fontSize={14}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          If you have questions or comments about this notice, you may{' '}
          <Text
            color={colors.primary}
            style={{ textDecorationLine: 'underline' }}
            onPress={() => Linking.openURL('mailto:hello@teasersoftware.com')}
          >
            email us at hello@teasersoftware.com
          </Text>{' '}
          or <Text color={colors.primary}>contact us by post at:</Text>
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          <Text color={colors.primary}>TEASER., JSC</Text>
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 4, color: colors.textSecondary }}
        >
          Tầng 3, tòa nhà 789, số 147 đường Hoàng Quốc Việt
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 4, color: colors.textSecondary }}
        >
          Hà Nội, Thành phố Hà Nội 100000
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 4, color: colors.textSecondary }}
        >
          Vietnam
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
            style={{ marginTop: 24 }}
            color={colors.primary}
          >
            14. HOW CAN YOU REVIEW, UPDATE, OR DELETE THE DATA WE COLLECT FROM
            YOU?
          </Text>
        </Box>
        <Text
          fontSize={14}
          style={{ marginTop: 8, color: colors.textSecondary }}
        >
          Based on the applicable laws of your country or state of residence in
          the <Text color={colors.primary}>US</Text>, you may have the right to
          request access to the personal information we collect from you,
          details about how we have processed it, correct inaccuracies, or
          delete your personal information. You may also have the right to
          withdraw your consent to our processing of your personal information.
          These rights may be limited in some circumstances by applicable law.
          To request to review, update, or delete your personal information,
          please fill out and submit a{' '}
          <Text color={colors.primary}>data subject access request</Text>.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
