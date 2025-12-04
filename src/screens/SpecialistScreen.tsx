import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';

export default function SpecialistScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Specialist Consultation</Text>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('SpecialistIntro', { target: 'neck' })}>
        <Text style={styles.buttonText}>Neck Specialist</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('SpecialistIntro', { target: 'knee' })}>
        <Text style={styles.buttonText}>Knee Specialist</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 32 },
  button: { backgroundColor: '#FF4081', padding: 16, borderRadius: 8, marginVertical: 8 },
  buttonText: { color: '#fff', fontSize: 18 },
});