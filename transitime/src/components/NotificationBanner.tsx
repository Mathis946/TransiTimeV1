import React from 'react';
import { View, Text } from 'react-native';

type Props = { message: string };

export default function NotificationBanner({ message }: Props) {
  if (!message) return null;
  return (
    <View style={{ backgroundColor: '#fffae6', padding: 10 }}>
      <Text>{message}</Text>
    </View>
  );
}
