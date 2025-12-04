import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { useNavigation } from '@react-navigation/native';
import { useUser, PainArea } from '../context/UserContext';

const PAIN_AREAS: PainArea[] = ['knee', 'shoulder', 'back', 'lower_back', 'general'];

export default function PainAreasScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { setProfile, profile } = useUser();
  const [selected, setSelected] = useState<PainArea[]>(profile.painAreas || []);

  const toggle = (area: PainArea) => {
    if (selected.includes(area)) {
      setSelected(selected.filter((a) => a !== area));
    } else {
      setSelected([...selected, area]);
    }
  };

  const handleNext = () => {
    setProfile({ ...profile, painAreas: selected });
    navigation.navigate('MainTabs');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select your pain areas</Text>
      {PAIN_AREAS.map((area) => (
        <TouchableOpacity
          key={area}
          style={[styles.chip, selected.includes(area) && styles.chipSelected]}
          onPress={() => toggle(area)}
        >
          <Text style={[styles.chipText, selected.includes(area) && styles.chipTextSelected]}>{area.replace('_', ' ')}</Text>
        </TouchableOpacity>
      ))}
      <TouchableOpacity style={styles.button} onPress={handleNext}>
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, marginBottom: 16, textAlign: 'center' },
  chip: {
    borderWidth: 1,
    borderColor: '#FF4081',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginVertical: 4,
    alignSelf: 'center',
  },
  chipSelected: { backgroundColor: '#FF4081' },
  chipText: { color: '#FF4081', fontSize: 16 },
  chipTextSelected: { color: '#fff' },
  button: {
    backgroundColor: '#FF4081',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginTop: 32,
    alignSelf: 'center',
  },
  buttonText: { color: '#fff', fontSize: 16 },
});