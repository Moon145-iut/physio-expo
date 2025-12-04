import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';

export default function SpecialistResultScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute() as any as { params: { target: string; metrics: any; answers: any } };
  const [assessment, setAssessment] = useState<{ severity: string; message: string } | null>(null);

  useEffect(() => {
    const { metrics, answers } = route.params;
    // Simple rule-based assessment
    let severity = 'low';
    if (answers.recentTrauma || answers.swelling) {
      severity = 'medium';
    }
    if (answers.recentTrauma && answers.swelling && answers.painDuringRest) {
      severity = 'high';
    }
    let message = '';
    switch (severity) {
      case 'low':
        message =
          'Your symptoms appear mild and may be due to posture or overuse. Focus on gentle exercises and monitor your pain. If symptoms persist, consult a doctor.';
        break;
      case 'medium':
        message =
          'Your symptoms suggest moderate stress or strain. Rest the area, avoid heavy activities, and consider seeing a healthcare professional.';
        break;
      case 'high':
        message =
          'Your symptoms could indicate a more serious issue. Please consult a doctor or physiotherapist as soon as possible.';
        break;
    }
    setAssessment({ severity, message });
  }, [route.params]);

  if (!assessment) {
    return (
      <View style={styles.container}>
        <Text>Assessing...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Assessment Result</Text>
      <Text style={styles.severity}>Severity: {assessment.severity}</Text>
      <Text style={styles.message}>{assessment.message}</Text>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('MainTabs')}>
        <Text style={styles.buttonText}>Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
  severity: { fontSize: 18, fontWeight: 'bold', marginBottom: 16, color: '#FF4081' },
  message: { fontSize: 16, marginBottom: 24, textAlign: 'center' },
  button: { backgroundColor: '#FF4081', padding: 12, borderRadius: 8 },
  buttonText: { color: '#fff', fontSize: 16 },
});