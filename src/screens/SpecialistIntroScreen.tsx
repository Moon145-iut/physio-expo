import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';

export default function SpecialistIntroScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute() as any as { params: { target: string } };
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{route.params.target === 'neck' ? 'Neck Specialist' : 'Knee Specialist'}</Text>
      <Text style={styles.text}>Please perform the recommended range of motion in front of your camera. This helps us measure your mobility.</Text>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('SpecialistCamera', { target: route.params.target })}>
        <Text style={styles.buttonText}>Start Camera Session</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
  text: { fontSize: 16, textAlign: 'center', marginBottom: 24 },
  button: { backgroundColor: '#FF4081', padding: 16, borderRadius: 8 },
  buttonText: { color: '#fff', fontSize: 18 },
});