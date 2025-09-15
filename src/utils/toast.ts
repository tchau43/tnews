import { Alert, Platform, ToastAndroid } from 'react-native';

type ToastType = 'success' | 'error' | 'info';

function showAndroid(message: string) {
  ToastAndroid.show(message, ToastAndroid.SHORT);
}

function showIOS(title: string, message: string) {
  // Simple fallback using Alert; replace with a custom banner if needed
  Alert.alert(title, message);
}

function notify(type: ToastType, message: string) {
  if (Platform.OS === 'android') {
    showAndroid(message);
  } else {
    const title = type === 'success' ? 'Success' : type === 'error' ? 'Error' : 'Info';
    showIOS(title, message);
  }
}

export const toast = {
  success: (message: string) => notify('success', message),
  error: (message: string) => notify('error', message),
  info: (message: string) => notify('info', message),
};

export default toast;


