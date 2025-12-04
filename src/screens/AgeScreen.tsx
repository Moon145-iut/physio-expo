import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { useNavigation } from '@react-navigation/native';
import { useUser } from '../context/UserContext';

export default function AgeScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { setProfile, profile } = useUser();
  const [age, setAge] = useState(profile.age ? String(profile.age) : '');
  const handleNext = () => {
    const n = parseInt(age, 10);
    if (!isNaN(n)) {
      setProfile({ ...profile, age: n });
      navigation.navigate('PainAreas');
    } else {
      alert('Please enter a valid age.');
    }
  };
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enter your age</Text>
      <TextInput
        style={styles.input}
        placeholder="Age"
        keyboardType="number-pad"
        value={age}
        onChangeText={setAge}
      />
      <TouchableOpacity style={styles.button} onPress={handleNext}>
        <Text style={styles.buttonText}>Next</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16 },
  title: { fontSize: 20, marginBottom: 16 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, padding: 12, width: '80%', marginBottom: 16 },
  button: { backgroundColor: '#FF4081', paddingVertical: 12, paddingHorizontal: 24, borderRadius: 8 },
  buttonText: { color: '#fff', fontSize: 16 },
});