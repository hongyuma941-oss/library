import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { Provider as PaperProvider } from 'react-native-paper';
import AppNavigator from './src/navigation/AppNavigator';

const theme = {
  colors: {
    primary: '#1E40AF',
    accent: '#3B82F6',
    background: '#F5F5F5',
    surface: '#FFFFFF',
    error: '#EF4444',
    text: '#333333',
    disabled: '#9CA3AF',
    placeholder: '#9CA3AF',
    backdrop: 'rgba(0,0,0,0.5)',
  },
};

export default function App() {
  return (
    <PaperProvider theme={theme}>
      <StatusBar style="light" />
      <AppNavigator />
    </PaperProvider>
  );
}
