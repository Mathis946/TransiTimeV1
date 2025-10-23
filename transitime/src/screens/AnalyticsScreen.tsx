import React from 'react';
import { View, Text } from 'react-native';
import useFetch from '../hooks/useFetch';
import { fetchAnalytics } from '../api/analytics';

export default function AnalyticsScreen() {
  const { data, loading } = useFetch(() => fetchAnalytics());

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 18, fontWeight: '700', marginBottom: 8 }}>Analytics</Text>
      {loading ? <Text>Loading...</Text> : null}
      {data ? data.map((a, idx) => <Text key={idx}>{`${a.metric}: ${a.value}`}</Text>) : null}
    </View>
  );
}
