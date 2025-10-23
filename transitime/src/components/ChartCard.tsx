import React from 'react';
import { View, Text } from 'react-native';

type Props = { title?: string; children?: React.ReactNode };

export default function ChartCard({ title, children }: Props) {
  return (
    <View style={{ padding: 12, borderRadius: 8, backgroundColor: '#fff', marginBottom: 8 }}>
      {title ? <Text style={{ fontWeight: '700', marginBottom: 6 }}>{title}</Text> : null}
      {children}
    </View>
  );
}
