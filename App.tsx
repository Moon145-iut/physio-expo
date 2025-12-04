import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { UserProvider } from './src/context/UserContext';

// Screens
import WelcomeScreen from './src/screens/WelcomeScreen';
import PhoneInputScreen from './src/screens/PhoneInputScreen';
import OtpScreen from './src/screens/OtpScreen';
import AgeScreen from './src/screens/AgeScreen';
import PainAreasScreen from './src/screens/PainAreasScreen';
import MainTabs from './src/navigation/MainTabs';
import ExerciseDetailScreen from './src/screens/ExerciseDetailScreen';
import ExerciseSessionScreen from './src/screens/ExerciseSessionScreen';
import SpecialistIntroScreen from './src/screens/SpecialistIntroScreen';
import SpecialistCameraScreen from './src/screens/SpecialistCameraScreen';
import SpecialistQuestionnaireScreen from './src/screens/SpecialistQuestionnaireScreen';
import SpecialistResultScreen from './src/screens/SpecialistResultScreen';

// Define the parameter list for stack navigation
export type RootStackParamList = {
  Welcome: undefined;
  PhoneInput: undefined;
  Otp: { phone: string };
  Age: undefined;
  PainAreas: undefined;
  MainTabs: undefined;
  ExerciseDetail: { exerciseId: string };
  ExerciseSession: { exerciseId: string; duration: number };
  SpecialistIntro: { target: string };
  SpecialistCamera: { target: string };
  SpecialistQuestionnaire: { target: string; metrics: any };
  SpecialistResult: { target: string; metrics: any; answers: any };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <UserProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Welcome" screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Welcome" component={WelcomeScreen} />
          <Stack.Screen name="PhoneInput" component={PhoneInputScreen} />
          <Stack.Screen name="Otp" component={OtpScreen} />
          <Stack.Screen name="Age" component={AgeScreen} />
          <Stack.Screen name="PainAreas" component={PainAreasScreen} />
          <Stack.Screen name="MainTabs" component={MainTabs} />
          <Stack.Screen name="ExerciseDetail" component={ExerciseDetailScreen} />
          <Stack.Screen name="ExerciseSession" component={ExerciseSessionScreen} />
          <Stack.Screen name="SpecialistIntro" component={SpecialistIntroScreen} />
          <Stack.Screen name="SpecialistCamera" component={SpecialistCameraScreen} />
          <Stack.Screen name="SpecialistQuestionnaire" component={SpecialistQuestionnaireScreen} />
          <Stack.Screen name="SpecialistResult" component={SpecialistResultScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </UserProvider>
  );
}