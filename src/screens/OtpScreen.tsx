import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useUser } from '../context/UserContext';

export default function OtpScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const route = useRoute() as any as { params: { phone: string } };
  const { setProfile, profile } = useUser();
  const [code, setCode] = useState('');
  const handleVerify = () => {
    // In real app, verify OTP via backend. For hackathon, accept '1234'
    if (code === '1234') {
      setProfile({ ...profile, phone: route.params.phone });
      navigation.navigate('Age');
    } else {
      alert('Invalid code. Try 1234 for demo.');
    }
  };
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enter OTP sent to {route.params.phone}</Text>
      <TextInput
        style={styles.input}
        placeholder="1234"
        keyboardType="number-pad"
        value={code}
        onChangeText={setCode}
      />
      <TouchableOpacity style={styles.button} onPress={handleVerify}>
        <Text style={styles.buttonText}>Verify</Text>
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