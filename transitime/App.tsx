import React from 'react';
import { SafeAreaView, Text } from 'react-native';
import Navigation from './src/navigation';

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Navigation />
      <Text style={{ position: 'absolute', bottom: 8, alignSelf: 'center' }}>TransiTime</Text>
    </SafeAreaView>
  );
}
