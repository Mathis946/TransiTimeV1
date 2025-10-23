import React from 'react';
import { View, Text } from 'react-native';
import StopSelector from '../components/StopSelector';
import useFetch from '../hooks/useFetch';
import { fetchDepartures } from '../api/departures';

export default function DeparturesScreen() {
  const { data, loading } = useFetch(() => fetchDepartures('default'));

  return (
    <View style={{ padding: 16 }}>
      <StopSelector
        stops={[{ id: 'default', name: 'Default Stop' }]}
        onSelect={() => {}}
      />
      {loading ? <Text>Loading...</Text> : null}
      {data ? (
        data.map((d) => (
          <Text key={d.id}>{`${d.line} — ${d.time}`}</Text>
        ))
      ) : null}
    </View>
  );
}
