import type { CompositeScreenProps, NavigatorScreenParams } from '@react-navigation/native';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';

import { SCREENS } from './SCREENS';

// ============================================
// Root Stack
// ============================================

export type RootStackParamList = {
  [SCREENS.ONBOARDING]: undefined;
  [SCREENS.MAIN_TAB]: NavigatorScreenParams<MainTabParamList> | undefined;
  [SCREENS.WRITE_NOTE]: undefined;
  [SCREENS.SETTING_STACK]: NavigatorScreenParams<SettingsStackParamList> | undefined;
};

// ============================================
// Main Bottom Tab
// ============================================

export type MainTabParamList = {
  [SCREENS.HOME_TAB]: undefined;
  [SCREENS.CALENDAR_TAB]: undefined;
  [SCREENS.OPTION_TAB]: undefined;
};

// ============================================
// Settings Stack
// ============================================

export type SettingsStackParamList = {
  [SCREENS.SETTINGS]: undefined;
  [SCREENS.SET_PASSWORD]: undefined;
  [SCREENS.CHANGE_PASSWORD]: undefined;
  [SCREENS.FONT_SIZE]: undefined;
};

// ============================================
// Screen Props
// ============================================

// Root Stack
export type RootStackScreenProps<T extends keyof RootStackParamList> = NativeStackScreenProps<
  RootStackParamList,
  T
>;

// Main Tab
export type MainTabScreenProps<T extends keyof MainTabParamList> = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, T>,
  NativeStackScreenProps<RootStackParamList, typeof SCREENS.MAIN_TAB>
>;

// Settings Stack
export type SettingsStackScreenProps<T extends keyof SettingsStackParamList> =
  NativeStackScreenProps<SettingsStackParamList, T>;
