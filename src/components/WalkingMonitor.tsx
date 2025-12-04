import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import * as Pedometer from 'expo-sensors';

export default function WalkingMonitor() {
  const [isAvailable, setIsAvailable] = useState<boolean | null>(null);
  const [steps, setSteps] = useState(0);
  const target = 2000; // target steps for demonstration

  useEffect(() => {
    let subscription: Pedometer.Subscription;
    (async () => {
      const available = await Pedometer.isAvailableAsync();
      setIsAvailable(available);
      if (available) {
        subscription = Pedometer.watchStepCount(({ steps }) => {
          setSteps(steps);
        });
      }
    })();
    return () => {
      subscription && subscription.remove();
    };
  }, []);

  if (isAvailable === null) {
    return <Text>Checking pedometer...</Text>;
  }
  if (isAvailable === false) {
    return <Text>Pedometer not available on this device.</Text>;
  }

  const meters = steps * 0.75; // approximate meters per step
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Walking Monitor</Text>
      <Text style={styles.body}>
        {meters.toFixed(0)} m walked / {target * 0.75} m target
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 24 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 4 },
  body: { fontSize: 16 },
});