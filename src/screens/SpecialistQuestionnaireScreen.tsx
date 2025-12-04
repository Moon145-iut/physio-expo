import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';

export default function SpecialistQuestionnaireScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute() as any as { params: { target: string; metrics: any } };
  const [answers, setAnswers] = useState<{ [key: string]: boolean | null }>({
    recentTrauma: null,
    swelling: null,
    painDuringRest: null,
  });

  const setAnswer = (key: string, value: boolean) => {
    setAnswers({ ...answers, [key]: value });
  };

  const ready = Object.values(answers).every((v) => v !== null);

  const handleSubmit = () => {
    navigation.navigate('SpecialistResult', { target: route.params.target, metrics: route.params.metrics, answers });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tell us about your pain</Text>
      {[
        { key: 'recentTrauma', question: 'Did you have a recent injury or accident?' },
        { key: 'swelling', question: 'Do you have swelling or redness?' },
        { key: 'painDuringRest', question: 'Is the pain present even when resting?' },
      ].map(({ key, question }) => (
        <View key={key} style={styles.questionContainer}>
          <Text style={styles.question}>{question}</Text>
          <View style={styles.answerRow}>
            <TouchableOpacity
              style={[styles.answerButton, answers[key] === true && styles.answerSelected]}
              onPress={() => setAnswer(key, true)}
            >
              <Text style={styles.answerText}>Yes</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.answerButton, answers[key] === false && styles.answerSelected]}
              onPress={() => setAnswer(key, false)}
            >
              <Text style={styles.answerText}>No</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
      <TouchableOpacity
        style={[styles.submitButton, !ready && { backgroundColor: '#ccc' }]}
        disabled={!ready}
        onPress={handleSubmit}
      >
        <Text style={styles.submitText}>Submit</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16, textAlign: 'center' },
  questionContainer: { marginBottom: 16 },
  question: { fontSize: 16, marginBottom: 8 },
  answerRow: { flexDirection: 'row', justifyContent: 'space-around' },
  answerButton: { borderWidth: 1, borderColor: '#FF4081', borderRadius: 8, padding: 8, width: '40%' },
  answerSelected: { backgroundColor: '#FF4081' },
  answerText: { textAlign: 'center', color: '#FF4081' },
  submitButton: { backgroundColor: '#FF4081', padding: 16, borderRadius: 8, alignItems: 'center', marginTop: 24 },
  submitText: { color: '#fff', fontSize: 18 },
});