import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import ExerciseAnimation from '../components/ExerciseAnimation';
import { useRoute, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { exercises } from '../utils/exercises';

export default function ExerciseDetailScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute() as any as { params: { exerciseId: string } };
  const exercise = exercises.find((e) => e.id === route.params.exerciseId);
  const [duration, setDuration] = useState(exercise?.durationSeconds || 30);

  if (!exercise) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Exercise not found.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/*
        If a Lottie URL is provided for this exercise, render the animation via
        the ExerciseAnimation component. Otherwise fall back to a static image.
       */}
      {exercise.lottieUrl ? (
        <ExerciseAnimation jsonUrl={exercise.lottieUrl} width={200} height={200} />
      ) : (
        <Image source={exercise.image} style={styles.image} resizeMode="contain" />
      )}
      <Text style={styles.title}>{exercise.name}</Text>
      <Text style={styles.description}>{exercise.description}</Text>
      <Text style={styles.subtitle}>Duration</Text>
      <View style={styles.durationRow}>
        <TouchableOpacity onPress={() => setDuration(Math.max(10, duration - 10))}>
          <Text style={styles.durationButton}>-</Text>
        </TouchableOpacity>
        <Text style={styles.durationText}>{duration}s</Text>
        <TouchableOpacity onPress={() => setDuration(duration + 10)}>
          <Text style={styles.durationButton}>+</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity
        style={styles.startButton}
        onPress={() => navigation.navigate('ExerciseSession', { exerciseId: exercise.id, duration })}
      >
        <Text style={styles.startButtonText}>Start</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, alignItems: 'center' },
  image: { width: 200, height: 200, marginBottom: 16 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 8 },
  description: { fontSize: 16, textAlign: 'center', marginBottom: 16 },
  subtitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 8 },
  durationRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  durationButton: { fontSize: 32, paddingHorizontal: 16, color: '#FF4081' },
  durationText: { fontSize: 24, marginHorizontal: 16 },
  startButton: { backgroundColor: '#FF4081', padding: 12, borderRadius: 8 },
  startButtonText: { color: '#fff', fontSize: 18 },
});
