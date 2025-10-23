import React from 'react';
import { View, Button } from 'react-native';

type Stop = { id: string; name: string };

type Props = {
  stops: Stop[];
  onSelect: (id: string) => void;
};

export default function StopSelector({ stops = [], onSelect }: Props) {
  return (
    <View>
      {stops.map((s) => (
        <Button key={s.id} title={s.name} onPress={() => onSelect(s.id)} />
      ))}
    </View>
  );
}
