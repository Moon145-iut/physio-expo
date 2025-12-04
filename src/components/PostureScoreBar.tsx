import React from 'react';
import { View, StyleSheet } from 'react-native';

interface Props {
  score: number;
}

export default function PostureScoreBar({ score }: Props) {
  return (
    <View style={styles.container}>
      <View
        style={[
          styles.bar,
          {
            width: `${score}%`,
            backgroundColor:
              score > 80 ? '#4CAF50' : score > 60 ? '#FFEB3B' : '#F44336',
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { height: 20, width: '100%', backgroundColor: '#eee', borderRadius: 10, overflow: 'hidden', marginVertical: 8 },
  bar: { height: '100%' },
});