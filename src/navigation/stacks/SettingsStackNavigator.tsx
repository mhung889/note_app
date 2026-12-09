import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { SCREENS } from '../SCREENS';
import { SettingsStackParamList } from '../types';
import SettingsScreen from '../../screens/settings/SettingsScreen';
import FontSizeScreen from '../../screens/settings/FontSizeScreen';
import SetPasswordScreen from '../../screens/settings/SetPasswordScreen';
import ChangePasswordScreen from '../../screens/settings/ChangePasswordScreen';

const SettingsStack = createNativeStackNavigator<SettingsStackParamList>();

export default function SettingsStackNavigator() {
  return (
    <SettingsStack.Navigator>
      <SettingsStack.Screen
        name={SCREENS.SETTINGS}
        component={SettingsScreen}
        options={{ title: 'Settings' }}
      />

      <SettingsStack.Screen
        name={SCREENS.SET_PASSWORD}
        component={SetPasswordScreen}
        options={{ title: 'Set Password' }}
      />

      <SettingsStack.Screen
        name={SCREENS.CHANGE_PASSWORD}
        component={ChangePasswordScreen}
        options={{ title: 'Change Password' }}
      />

      <SettingsStack.Screen
        name={SCREENS.FONT_SIZE}
        component={FontSizeScreen}
        options={{ title: 'Font Size' }}
      />
    </SettingsStack.Navigator>
  );
}
