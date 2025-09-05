import React from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PrivacyPolicyContent } from '../../../features/privacy-policy/components/PrivacyPolicyContent';
import { privacyPolicyData } from '../../../features/privacy-policy/data/privacyPolicyData';

export default function PrivacyPolicyScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <PrivacyPolicyContent data={privacyPolicyData} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flex: 1,
  },
});
