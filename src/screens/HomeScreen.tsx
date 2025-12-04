import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { useUser } from '../context/UserContext';
import { exercises, Exercise } from '../utils/exercises';
import ExerciseCard from '../components/ExerciseCard';
import WalkingMonitor from '../components/WalkingMonitor';

export default function HomeScreen() {
  const { profile } = useUser();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [recommendations, setRecommendations] = useState<Exercise[]>([]);

  useEffect(() => {
    // Filter exercises based on pain areas and age range
    const rec = exercises
      .filter((ex) => {
        if (profile.age && profile.age >= 40) {
          return ex.category === 'musculoskeletal';
        }
        return true;
      })
      .filter((ex) => {
        if (profile.painAreas && profile.painAreas.length > 0) {
          return ex.targetPainAreas.some((p) => profile.painAreas.includes(p));
        }
        return true;
      });
    setRecommendations(rec);
  }, [profile]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Recommended Exercises</Text>
      {recommendations.map((exercise) => (
        <ExerciseCard
          key={exercise.id}
          exercise={exercise}
          onPress={() => navigation.navigate('ExerciseDetail', { exerciseId: exercise.id })}
        />
      ))}
      <Text style={styles.subtitle}>Lifestyle Tips</Text>
      <Text style={styles.body}>
        • Maintain proper posture throughout the day.{"\n"}
        • Stay hydrated and get adequate sleep.{"\n"}
        • Take short breaks when sitting for long periods.
      </Text>
      <Text style={styles.subtitle}>Diet To-Do</Text>
      <Text style={styles.body}>
        • Eat a balanced diet rich in fruits and vegetables.{"\n"}
        • Include protein to support muscle recovery.{"\n"}
        • Reduce processed foods and sugars.
      </Text>
      <WalkingMonitor />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 8 },
  subtitle: { fontSize: 20, fontWeight: 'bold', marginTop: 24, marginBottom: 8 },
  body: { fontSize: 14, lineHeight: 20, color: '#333' },
});