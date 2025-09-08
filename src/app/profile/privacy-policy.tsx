/* eslint-disable react-native/no-inline-styles */
/* eslint-disable react/no-unescaped-entities */
import React from 'react';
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

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.surface }}>
      <ScrollView
        contentContainerStyle={{ marginHorizontal: 24, marginTop: 20 }}
      >
        <Box
          flexDirection='row'
          alignItems='center'
          justifyContent='center'
          position='relative'
        >
          <Box position='absolute' left={0}>
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={{ marginBottom: 20 }}
            >
              <Ionicons name='chevron-back-outline' size={24} color={colors.text} />
            </TouchableOpacity>
          </Box>
            <Text
              fontSize={16}
              fontWeight='semibold'
              style={{ marginBottom: 20 }}
            >
              Term of Service & Privacy Policy
            </Text>
        </Box>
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
        <Text fontSize={FontSize.EXTRA_LARGE} fontWeight='bold' style={{ marginTop: 24 }} color={colors.primary}>
            SUMMARY OF KEY POINTS 
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          This summary provides key points from our
          Privacy Notice, but you can find out more details about any of these
          topics by clicking the link following each key point or by using our
          table of contents below to find the section you are looking for.
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          - What personal information do we process? When you visit, use, or
          navigate our Services, we may process personal information depending
          on how you interact with us and the Services, the choices you make,
          and the products and features you use. Learn more about personal
          information you disclose to us.
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          - Do we process any sensitive personal information? Some of the
          information may be considered "special" or "sensitive" in certain
          jurisdictions, for example your racial or ethnic origins, sexual
          orientation, and religious beliefs. We do not process sensitive
          personal information.
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          - Do we collect any information from third parties? We do not collect
          any information from third parties.
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          - How do we process your information? We process your information to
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
          - In what situations and with which parties do we share personal
          information? We may share information in specific situations and with
          specific third parties. Learn more about when and with whom we share
          your personal information.
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          - How do we keep your information safe? We have adequate
          organizational and technical processes and procedures in place to
          protect your personal information. However, no electronic transmission
          over the internet or information storage technology can be guaranteed
          to be 100% secure, so we cannot promise or guarantee that hackers,
          cybercriminals, or other unauthorized third parties will not be able
          to defeat our security and improperly collect, access, steal, or
          modify your information. Learn more about how we keep your information
          safe.
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          - What are your rights? Depending on where you are located
          geographically, the applicable privacy law may mean you have certain
          rights regarding your personal information. Learn more about your
          privacy rights.
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          - How do you exercise your rights? The easiest way to exercise your
          rights is by submitting a data subject access request, or by
          contacting us. We will consider and act upon any request in accordance
          with applicable data protection laws.
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          - Want to learn more about what we do with any information we collect?
          Review the Privacy Notice in full.
        </Text>
        <Text
          fontSize={14}
          style={{ marginTop: 16, color: colors.textSecondary }}
        >
          ## TABLE OF CONTENTS 1. WHAT INFORMATION DO WE COLLECT? 2. HOW DO WE
          PROCESS YOUR INFORMATION? 3. WHAT LEGAL BASES DO WE RELY ON TO PROCESS
          YOUR PERSONAL INFORMATION? 4. WHEN AND WITH WHOM DO WE SHARE YOUR
          PERSONAL INFORMATION? 5. DO WE USE COOKIES AND OTHER TRACKING
          TECHNOLOGIES? 6. HOW LONG DO WE KEEP YOUR INFORMATION? 7. HOW DO WE
          KEEP YOUR INFORMATION SAFE? 8. DO WE COLLECT INFORMATION FROM MINORS?
          9. WHAT ARE YOUR PRIVACY RIGHTS? 10. CONTROLS FOR DO-NOT-TRACK
          FEATURES 11. DO UNITED STATES RESIDENTS HAVE SPECIFIC PRIVACY RIGHTS?
          12. DO WE MAKE UPDATES TO THIS NOTICE? 13. HOW CAN YOU CONTACT US
          ABOUT THIS NOTICE? 14. HOW CAN YOU REVIEW, UPDATE, OR DELETE THE DATA
          WE COLLECT FROM YOU?
        </Text>

        {/* 1. WHAT INFORMATION DO WE COLLECT? */}
        <Text
          fontSize={FontSize.EXTRA_LARGE}
          fontWeight='bold'
          style={{ marginTop: 24 }}
          color={colors.text}
        >
          1. WHAT INFORMATION DO WE COLLECT?
        </Text>

        <Text fontSize={16} fontWeight='bold' style={{ marginTop: 16 }}>
          Personal information you disclose to us
        </Text>
        <Text fontSize={14} style={{ marginTop: 8, color: colors.textSecondary }}>
          In Short: We collect personal information that you provide to us.
        </Text>
        <Text fontSize={14} style={{ marginTop: 8, color: colors.textSecondary }}>
          We collect personal information that you voluntarily provide to us when you
          express an interest in obtaining information about us or our products and
          Services, when you participate in activities on the Services, or otherwise
          when you contact us.
        </Text>
        <Text fontSize={14} style={{ marginTop: 8, color: colors.textSecondary }}>
          Personal Information Provided by You. The personal information that we collect
          depends on the context of your interactions with us and the Services, the choices
          you make, and the products and features you use. The personal information we
          collect may include the following:
        </Text>
        <Box mt={8}>
          <Box flexDirection='row' alignItems='flex-start' mb={6}>
            <Text fontSize={14} style={{ marginRight: 6, color: colors.textSecondary }}>•</Text>
            <Text fontSize={14} style={{ flex: 1, color: colors.textSecondary }}>names</Text>
          </Box>
          <Box flexDirection='row' alignItems='flex-start' mb={6}>
            <Text fontSize={14} style={{ marginRight: 6, color: colors.textSecondary }}>•</Text>
            <Text fontSize={14} style={{ flex: 1, color: colors.textSecondary }}>phone numbers</Text>
          </Box>
          <Box flexDirection='row' alignItems='flex-start' mb={6}>
            <Text fontSize={14} style={{ marginRight: 6, color: colors.textSecondary }}>•</Text>
            <Text fontSize={14} style={{ flex: 1, color: colors.textSecondary }}>email addresses</Text>
          </Box>
          <Box flexDirection='row' alignItems='flex-start' mb={6}>
            <Text fontSize={14} style={{ marginRight: 6, color: colors.textSecondary }}>•</Text>
            <Text fontSize={14} style={{ flex: 1, color: colors.textSecondary }}>mailing addresses</Text>
          </Box>
          <Box flexDirection='row' alignItems='flex-start'>
            <Text fontSize={14} style={{ marginRight: 6, color: colors.textSecondary }}>•</Text>
            <Text fontSize={14} style={{ flex: 1, color: colors.textSecondary }}>contact preferences</Text>
          </Box>
        </Box>
        <Text fontSize={14} style={{ marginTop: 8, color: colors.textSecondary }}>
          Sensitive Information. We do not process sensitive information.
        </Text>
        <Text fontSize={14} style={{ marginTop: 8, color: colors.textSecondary }}>
          All personal information that you provide to us must be true, complete, and accurate,
          and you must notify us of any changes to such personal information.
        </Text>

        <Text fontSize={16} fontWeight='bold' style={{ marginTop: 16 }}>
          Information automatically collected
        </Text>
        <Text fontSize={14} style={{ marginTop: 8, color: colors.textSecondary }}>
          In Short: Some information — such as your Internet Protocol (IP) address and/or
          browser and device characteristics — is collected automatically when you visit our Services.
        </Text>
        <Text fontSize={14} style={{ marginTop: 8, color: colors.textSecondary }}>
          We automatically collect certain information when you visit, use, or navigate the Services.
          This information does not reveal your specific identity (like your name or contact information)
          but may include device and usage information, such as your IP address, browser and device
          characteristics, operating system, language preferences, referring URLs, device name, country,
          location, information about how and when you use our Services, and other technical information.
          This information is primarily needed to maintain the security and operation of our Services, and
          for our internal analytics and reporting purposes.
        </Text>
        <Text fontSize={14} style={{ marginTop: 8, color: colors.textSecondary }}>
          The information we collect includes:
        </Text>
        <Box mt={8}>
          <Box flexDirection='row' alignItems='flex-start' mb={6}>
            <Text fontSize={14} style={{ marginRight: 6, color: colors.textSecondary }}>•</Text>
            <Text fontSize={14} style={{ flex: 1, color: colors.textSecondary }}>
              Log and Usage Data. Service-related, diagnostic, usage, and performance information our
              servers automatically collect when you access or use our Services and which we record in
              log files.
            </Text>
          </Box>
          <Box flexDirection='row' alignItems='flex-start' mb={6}>
            <Text fontSize={14} style={{ marginRight: 6, color: colors.textSecondary }}>•</Text>
            <Text fontSize={14} style={{ flex: 1, color: colors.textSecondary }}>
              Device Data. Information about your computer, phone, tablet, or other device you use to
              access the Services.
            </Text>
          </Box>
          <Box flexDirection='row' alignItems='flex-start'>
            <Text fontSize={14} style={{ marginRight: 6, color: colors.textSecondary }}>•</Text>
            <Text fontSize={14} style={{ flex: 1, color: colors.textSecondary }}>
              Location Data. Information about your device's location, which can be either precise or
              imprecise. You can opt out via your device settings.
            </Text>
          </Box>
        </Box>

        {/* 2. HOW DO WE PROCESS YOUR INFORMATION? */}
        <Text
          fontSize={FontSize.EXTRA_LARGE}
          fontWeight='bold'
          style={{ marginTop: 24 }}
          color={colors.text}
        >
          2. HOW DO WE PROCESS YOUR INFORMATION?
        </Text>
        <Text fontSize={14} style={{ marginTop: 8, color: colors.textSecondary }}>
          In Short: We process your information to provide, improve, and administer our Services,
          communicate with you, for security and fraud prevention, and to comply with law. We may
          also process your information for other purposes with your consent.
        </Text>
        <Text fontSize={14} style={{ marginTop: 8, color: colors.textSecondary }}>
          We process your personal information for a variety of reasons, depending on how you
          interact with our Services, including:
        </Text>
        <Box mt={8}>
          <Box flexDirection='row' alignItems='flex-start' mb={6}>
            <Text fontSize={14} style={{ marginRight: 6, color: colors.textSecondary }}>•</Text>
            <Text fontSize={14} style={{ flex: 1, color: colors.textSecondary }}>To deliver and facilitate delivery of services to the user.</Text>
          </Box>
          <Box flexDirection='row' alignItems='flex-start' mb={6}>
            <Text fontSize={14} style={{ marginRight: 6, color: colors.textSecondary }}>•</Text>
            <Text fontSize={14} style={{ flex: 1, color: colors.textSecondary }}>To enable user-to-user communications.</Text>
          </Box>
          <Box flexDirection='row' alignItems='flex-start' mb={6}>
            <Text fontSize={14} style={{ marginRight: 6, color: colors.textSecondary }}>•</Text>
            <Text fontSize={14} style={{ flex: 1, color: colors.textSecondary }}>To send you marketing and promotional communications (per your preferences).</Text>
          </Box>
          <Box flexDirection='row' alignItems='flex-start' mb={6}>
            <Text fontSize={14} style={{ marginRight: 6, color: colors.textSecondary }}>•</Text>
            <Text fontSize={14} style={{ flex: 1, color: colors.textSecondary }}>To deliver targeted advertising.</Text>
          </Box>
          <Box flexDirection='row' alignItems='flex-start'>
            <Text fontSize={14} style={{ marginRight: 6, color: colors.textSecondary }}>•</Text>
            <Text fontSize={14} style={{ flex: 1, color: colors.textSecondary }}>To save or protect an individual's vital interest.</Text>
          </Box>
        </Box>

        {/* 3. WHAT LEGAL BASES DO WE RELY ON TO PROCESS YOUR INFORMATION? */}
        <Text
          fontSize={FontSize.EXTRA_LARGE}
          fontWeight='bold'
          style={{ marginTop: 24 }}
          color={colors.text}
        >
          3. WHAT LEGAL BASES DO WE RELY ON TO PROCESS YOUR INFORMATION?
        </Text>
        <Text fontSize={14} style={{ marginTop: 8, color: colors.textSecondary }}>
          In Short: We only process your personal information when we believe it is necessary and we
          have a valid legal reason to do so under applicable law, like with your consent, to comply
          with laws, to provide you with services, to enter into or fulfill our contractual obligations,
          to protect your rights, or to fulfill our legitimate business interests.
        </Text>
        <Text fontSize={14} style={{ marginTop: 8, color: colors.textSecondary }}>
          If you are located in the EU, UK, or Canada, the valid legal bases may include Consent,
          Performance of a Contract, Legitimate Interests, Legal Obligations, and Vital Interests.
        </Text>

        {/* 4. WHEN AND WITH WHOM DO WE SHARE YOUR PERSONAL INFORMATION? */}
        <Text
          fontSize={FontSize.EXTRA_LARGE}
          fontWeight='bold'
          style={{ marginTop: 24 }}
          color={colors.text}
        >
          4. WHEN AND WITH WHOM DO WE SHARE YOUR PERSONAL INFORMATION?
        </Text>
        <Text fontSize={14} style={{ marginTop: 8, color: colors.textSecondary }}>
          In Short: We may share information in specific situations described in this section, such as
          with service providers or in connection with a business transfer.
        </Text>
        <Text fontSize={14} style={{ marginTop: 8, color: colors.textSecondary }}>
          Business Transfers. We may share or transfer your information in connection with, or during
          negotiations of, any merger, sale of company assets, financing, or acquisition of all or a
          portion of our business to another company.
        </Text>

        {/* 5. DO WE USE COOKIES AND OTHER TRACKING TECHNOLOGIES? */}
        <Text
          fontSize={FontSize.EXTRA_LARGE}
          fontWeight='bold'
          style={{ marginTop: 24 }}
          color={colors.text}
        >
          5. DO WE USE COOKIES AND OTHER TRACKING TECHNOLOGIES?
        </Text>
        <Text fontSize={14} style={{ marginTop: 8, color: colors.textSecondary }}>
          In Short: We may use cookies and other tracking technologies to collect and store your
          information. See our Cookie Notice for more details.
        </Text>

        {/* 6. HOW LONG DO WE KEEP YOUR INFORMATION? */}
        <Text
          fontSize={FontSize.EXTRA_LARGE}
          fontWeight='bold'
          style={{ marginTop: 24 }}
          color={colors.text}
        >
          6. HOW LONG DO WE KEEP YOUR INFORMATION?
        </Text>
        <Text fontSize={14} style={{ marginTop: 8, color: colors.textSecondary }}>
          In Short: We keep your information for as long as necessary to fulfill the purposes outlined
          in this Privacy Notice unless otherwise required by law.
        </Text>
        <Text fontSize={14} style={{ marginTop: 8, color: colors.textSecondary }}>
          We will only keep your personal information for as long as it is necessary for the purposes
          set out in this Privacy Notice, unless a longer retention period is required or permitted by
          law. When we have no ongoing legitimate business need to process your personal information,
          we will delete or anonymize it, or securely store it and isolate it from any further processing
          until deletion is possible.
        </Text>

        {/* 7. HOW DO WE KEEP YOUR INFORMATION SAFE? */}
        <Text
          fontSize={FontSize.EXTRA_LARGE}
          fontWeight='bold'
          style={{ marginTop: 24 }}
          color={colors.text}
        >
          7. HOW DO WE KEEP YOUR INFORMATION SAFE?
        </Text>
        <Text fontSize={14} style={{ marginTop: 8, color: colors.textSecondary }}>
          In Short: We aim to protect your personal information through a system of organizational and
          technical security measures; however, no method is 100% secure.
        </Text>

        {/* 8. DO WE COLLECT INFORMATION FROM MINORS? */}
        <Text
          fontSize={FontSize.EXTRA_LARGE}
          fontWeight='bold'
          style={{ marginTop: 24 }}
          color={colors.text}
        >
          8. DO WE COLLECT INFORMATION FROM MINORS?
        </Text>
        <Text fontSize={14} style={{ marginTop: 8, color: colors.textSecondary }}>
          In Short: We do not knowingly collect data from or market to children under 18 years of age
          (or the equivalent age in your jurisdiction). If you believe we have collected such data,
          please contact us at hello@teasersoftware.com so we can take appropriate action.
        </Text>

        {/* 9. WHAT ARE YOUR PRIVACY RIGHTS? */}
        <Text
          fontSize={FontSize.EXTRA_LARGE}
          fontWeight='bold'
          style={{ marginTop: 24 }}
          color={colors.text}
        >
          9. WHAT ARE YOUR PRIVACY RIGHTS?
        </Text>
        <Text fontSize={14} style={{ marginTop: 8, color: colors.textSecondary }}>
          In Short: Depending on where you live, you may have rights that allow you greater access to
          and control over your personal information (for example, access, rectification, deletion,
          restriction, portability, and objection to certain processing). You can make a request using
          the contact details below. We will consider and act upon any request in accordance with
          applicable data protection laws.
        </Text>
        <Text fontSize={14} style={{ marginTop: 8, color: colors.textSecondary }}>
          Withdrawing consent: If we rely on your consent to process your personal information, you may
          withdraw it at any time by contacting us. This will not affect the lawfulness of processing
          before withdrawal.
        </Text>

        {/* 10. CONTROLS FOR DO-NOT-TRACK FEATURES */}
        <Text
          fontSize={FontSize.EXTRA_LARGE}
          fontWeight='bold'
          style={{ marginTop: 24 }}
          color={colors.text}
        >
          10. CONTROLS FOR DO-NOT-TRACK FEATURES
        </Text>
        <Text fontSize={14} style={{ marginTop: 8, color: colors.textSecondary }}>
          Most web browsers and some mobile operating systems and mobile applications include a
          Do-Not-Track (DNT) feature or setting. Because no uniform technology standard for recognizing
          and implementing DNT signals has been finalized, we do not currently respond to DNT browser
          signals or any other mechanism that automatically communicates your choice not to be tracked
          online.
        </Text>

        {/* 11. DO UNITED STATES RESIDENTS HAVE SPECIFIC PRIVACY RIGHTS? */}
        <Text
          fontSize={FontSize.EXTRA_LARGE}
          fontWeight='bold'
          style={{ marginTop: 24 }}
          color={colors.text}
        >
          11. DO UNITED STATES RESIDENTS HAVE SPECIFIC PRIVACY RIGHTS?
        </Text>
        <Text fontSize={14} style={{ marginTop: 8, color: colors.textSecondary }}>
          In Short: Depending on your state (e.g., CA, CO, CT, DE, FL, IN, IA, KY, MD, MN, MT, NE,
          NH, NJ, OR, RI, TN, TX, UT, VA), you may have rights to access, correct, delete, obtain a
          copy of, or opt out of certain processing of your personal information. Requests may be
          subject to verification and limits under applicable law.
        </Text>

        {/* 12. DO WE MAKE UPDATES TO THIS NOTICE? */}
        <Text
          fontSize={FontSize.EXTRA_LARGE}
          fontWeight='bold'
          style={{ marginTop: 24 }}
          color={colors.text}
        >
          12. DO WE MAKE UPDATES TO THIS NOTICE?
        </Text>
        <Text fontSize={14} style={{ marginTop: 8, color: colors.textSecondary }}>
          In Short: Yes. We will update this Privacy Notice as necessary to stay compliant with
          relevant laws. The updated version will be indicated by an updated “Revised” date at the top
          of this notice.
        </Text>

        {/* 13. HOW CAN YOU CONTACT US ABOUT THIS NOTICE? */}
        <Text
          fontSize={FontSize.EXTRA_LARGE}
          fontWeight='bold'
          style={{ marginTop: 24 }}
          color={colors.text}
        >
          13. HOW CAN YOU CONTACT US ABOUT THIS NOTICE?
        </Text>
        <Text fontSize={14} style={{ marginTop: 8, color: colors.textSecondary }}>
          If you have questions or comments about this notice, you may email us at
          hello@teasersoftware.com or contact us by post at: TEASER., JSC, Tầng 3, tòa nhà 789,
          số 147 đường Hoàng Quốc Việt, Hà Nội, Thành phố Hà Nội 100000, Vietnam.
        </Text>

        {/* 14. HOW CAN YOU REVIEW, UPDATE, OR DELETE THE DATA WE COLLECT FROM YOU? */}
        <Text
          fontSize={FontSize.EXTRA_LARGE}
          fontWeight='bold'
          style={{ marginTop: 24 }}
          color={colors.text}
        >
          14. HOW CAN YOU REVIEW, UPDATE, OR DELETE THE DATA WE COLLECT FROM YOU?
        </Text>
        <Text fontSize={14} style={{ marginTop: 8, color: colors.textSecondary }}>
          Based on the applicable laws of your country or state of residence in the US, you may have
          the right to request access to the personal information we collect from you, details about how
          we have processed it, correct inaccuracies, or delete your personal information. To submit a
          request, please contact us at hello@teasersoftware.com.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
