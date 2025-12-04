import React, { useEffect, useRef, useState, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { Camera } from 'expo-camera';
import { RootStackParamList } from '../../App';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import * as Speech from 'expo-speech';
import PostureScoreBar from '../components/PostureScoreBar';

export default function ExerciseSessionScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute() as any as { params: { exerciseId: string; duration: number } };
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [timeLeft, setTimeLeft] = useState(route.params.duration);
  const [score, setScore] = useState(100);
  const [feedback, setFeedback] = useState('');
  const cameraRef = useRef<Camera>(null);

  // Replace this URL with the address of your backend server. For testing on the
  // same machine as the Expo client, use your machine's LAN IP. Example:
  // const BACKEND_URL = 'http://192.168.0.5:8000';
  const BACKEND_URL = 'http://192.168.0.110:8000';

  // Request camera permission on mount
  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  // Countdown timer
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((t) => t - 1);
      }, 1000);
    } else {
      clearInterval(timer);
      Speech.speak('Great job! Exercise finished.');
      navigation.goBack();
    }
    return () => clearInterval(timer);
  }, [timeLeft]);

  // Placeholder: Simulate posture score update and voice feedback
  // Poll the backend with camera frames to update the posture score and feedback.
  const sendFrameToBackend = useCallback(async () => {
    if (!cameraRef.current) return;
    try {
      const photo = await cameraRef.current.takePictureAsync({ base64: true, quality: 0.3 });
      if (!photo.base64) return;
      const payload = { imageBase64: photo.base64 };
      const res = await fetch(`${BACKEND_URL}/pose`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (typeof data.score === 'number') {
        setScore(data.score);
      }
      if (Array.isArray(data.cues) && data.cues.length > 0) {
        const cue = data.cues[0];
        setFeedback(cue);
        Speech.speak(cue);
      }
    } catch (error) {
      console.warn('Error sending frame to backend', error);
    }
  }, [BACKEND_URL]);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (hasPermission && timeLeft > 0) {
      // Start polling every second
      interval = setInterval(() => {
        sendFrameToBackend();
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [hasPermission, timeLeft, sendFrameToBackend]);

  if (hasPermission === null) {
    return (
      <View style={styles.center}>
        <Text>Requesting camera permission...</Text>
      </View>
    );
  }
  if (hasPermission === false) {
    return (
      <View style={styles.center}>
        <Text>No access to camera.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Camera style={styles.camera} type={Camera.Constants.Type.front} ref={cameraRef} />
      <PostureScoreBar score={score} />
      <Text style={styles.timer}>{timeLeft}s</Text>
      <Text style={styles.feedback}>{feedback}</Text>
      <TouchableOpacity style={styles.stopButton} onPress={() => navigation.goBack()}>
        <Text style={styles.stopButtonText}>Stop</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  camera: { flex: 4 },
  timer: { fontSize: 32, fontWeight: 'bold', textAlign: 'center', marginTop: 8 },
  feedback: { fontSize: 18, textAlign: 'center', marginTop: 8, color: '#FF4081' },
  stopButton: { position: 'absolute', bottom: 32, alignSelf: 'center', backgroundColor: '#FF4081', padding: 12, borderRadius: 8 },
  stopButtonText: { color: '#fff', fontSize: 18 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
