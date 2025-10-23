import React from 'react';
import { View, Text } from 'react-native';
import useFetch from '../hooks/useFetch';
import { fetchTraffic } from '../api/traffic';

export default function TrafficScreen() {
  const { data, loading } = useFetch(() => fetchTraffic());

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 18, fontWeight: '700', marginBottom: 8 }}>Traffic</Text>
      {loading ? <Text>Loading...</Text> : null}
      {data ? data.map((t) => <Text key={t.id}>{`${t.description} — ${t.status}`}</Text>) : null}
    </View>
  );
}
