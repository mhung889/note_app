import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { SCREENS } from './SCREENS';
import { RootStackParamList } from './types';
import { screenOptions } from './screenOption';
import MainTabNavigator from './MainTabNavigator';
import WriteNoteScreen from '../screens/note/WriteNoteScreen';
import SettingsStackNavigator from './stacks/SettingsStackNavigator';
import OnboardingScreen from '../screens/onboarding/OnboardingScreen';

const RootStack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <RootStack.Navigator
      initialRouteName={SCREENS.ONBOARDING}
      screenOptions={screenOptions.default}
    >
      <RootStack.Screen name={SCREENS.ONBOARDING} component={OnboardingScreen} />

      <RootStack.Group>
        <RootStack.Screen name={SCREENS.MAIN_TAB} component={MainTabNavigator} />
        <RootStack.Screen name={SCREENS.WRITE_NOTE} component={WriteNoteScreen} />
        <RootStack.Screen name={SCREENS.SETTING_STACK} component={SettingsStackNavigator} />
      </RootStack.Group>
    </RootStack.Navigator>
  );
}
