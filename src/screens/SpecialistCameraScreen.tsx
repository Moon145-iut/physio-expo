import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { Camera, CameraView } from 'expo-camera';

export default function SpecialistCameraScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute() as any as { params: { target: string } };

  const [permission, setPermission] = useState<boolean | null>(null);
  const [seconds, setSeconds] = useState(10);

  // CameraView is the renderable component in the latest expo-camera API
  const cameraRef = useRef<CameraView | null>(null);

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setPermission(status === 'granted');
    })();
  }, []);

  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (seconds > 0) {
      timer = setInterval(() => setSeconds((s) => s - 1), 1000);
    } else {
      // placeholder metrics
      const metrics = { rangeOfMotion: Math.random() * 90 + 30 };
      navigation.navigate('SpecialistQuestionnaire', {
        target: route.params.target,
        metrics,
      });
    }
    return () => clearInterval(timer);
  }, [seconds, navigation, route.params?.target]);

  if (permission === null) {
    return (
      <View style={styles.center}>
        <Text>Requesting permission...</Text>
      </View>
    );
  }

  if (permission === false) {
    return (
      <View style={styles.center}>
        <Text>No camera access.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView style={styles.camera} facing="front" ref={cameraRef} />
      <Text style={styles.timer}>{seconds}s</Text>
      <Text style={styles.instructions}>Perform your movement slowly and steadily.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  camera: { flex: 4 },
  timer: { fontSize: 32, textAlign: 'center', marginTop: 8 },
  instructions: { textAlign: 'center', marginTop: 8, fontSize: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
