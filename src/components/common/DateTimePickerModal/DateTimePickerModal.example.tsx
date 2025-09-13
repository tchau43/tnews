import React, { useState } from 'react';
import { View, TouchableOpacity, Alert } from 'react-native';
import { DateTimePickerModal } from './DateTimePickerModal';
import { Text } from '@/components/common/Text/Text';

/**
 * Example usage of DateTimePickerModal component
 * This file demonstrates how to use the DateTimePickerModal in your app
 */
export function DateTimePickerModalExample() {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedDateTime, setSelectedDateTime] = useState<Date | null>(null);

  const handleConfirm = (dateTime: Date) => {
    setSelectedDateTime(dateTime);
    Alert.alert(
      'Date & Time Selected',
      `Selected: ${dateTime.toLocaleString()}`,
      [{ text: 'OK' }]
    );
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
      <Text style={{ marginBottom: 20, fontSize: 18, fontWeight: 'bold' }}>
        DateTimePickerModal Example
      </Text>
      
      <TouchableOpacity
        style={{
          backgroundColor: '#007AFF',
          paddingHorizontal: 20,
          paddingVertical: 12,
          borderRadius: 8,
          marginBottom: 20,
        }}
        onPress={() => setIsVisible(true)}
      >
        <Text style={{ color: 'white', fontSize: 16, fontWeight: '500' }}>
          Open DateTime Picker
        </Text>
      </TouchableOpacity>

      {selectedDateTime && (
        <Text style={{ fontSize: 14, color: '#666', textAlign: 'center' }}>
          Last selected: {selectedDateTime.toLocaleString()}
        </Text>
      )}

      <DateTimePickerModal
        visible={isVisible}
        onClose={() => setIsVisible(false)}
        onConfirm={handleConfirm}
        initialDateTime={selectedDateTime || undefined}
        maxDate={new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)} // 1 year from now
        minDate={new Date(Date.now() - 365 * 24 * 60 * 60 * 1000)} // 1 year ago
      />
    </View>
  );
}
