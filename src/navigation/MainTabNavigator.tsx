import React from 'react';
import { ColorValue } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@react-native-vector-icons/ionicons/static';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { SCREENS } from './SCREENS';
import { colors } from '../theme/color';
import { MainTabParamList } from './types';

import Home from '../screens/home/Home';
import OptionScreen from '../screens/options/OptionScreen';
import CalendarScreen from '../screens/calendar/CalendarScreen';

const MainTab = createBottomTabNavigator<MainTabParamList>();

interface renderIconProps {
  focused: boolean;
  color: ColorValue;
  size: number;
  routeName: string;
}

const renderIcon = ({ focused, color, size, routeName }: renderIconProps) => {
  const icons = {
    [SCREENS.HOME_TAB]: focused ? 'document' : 'document-outline',
    [SCREENS.CALENDAR_TAB]: focused ? 'calendar' : 'calendar-outline',
    [SCREENS.OPTION_TAB]: focused ? 'menu' : 'menu-outline',
  } as const;
  const iconName = icons[routeName as keyof typeof icons];
  switch (routeName) {
    case SCREENS.HOME_TAB:
      return <Ionicons name={iconName} size={size} color={color} />;
    case SCREENS.CALENDAR_TAB:
      return <Ionicons name={iconName} size={size} color={color} />;
    case SCREENS.OPTION_TAB:
      return <Ionicons name={iconName} size={size} color={color} />;
  }
};

export default function MainTabNavigator() {
  const { t } = useTranslation();

  return (
    <MainTab.Navigator
      initialRouteName={SCREENS.HOME_TAB}
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, size, color }) =>
          renderIcon({ focused, size, color, routeName: route.name }),
        tabBarActiveTintColor: colors.RoyalBlue1,
        headerShown: false,
      })}
    >
      <MainTab.Screen
        name={SCREENS.HOME_TAB}
        component={Home}
        options={{ title: t('tabs.home') }}
      />
      <MainTab.Screen
        name={SCREENS.CALENDAR_TAB}
        component={CalendarScreen}
        options={{ title: t('Calendar') }}
      />
      <MainTab.Screen
        name={SCREENS.OPTION_TAB}
        component={OptionScreen}
        options={{ title: t('Option') }}
      />
    </MainTab.Navigator>
  );
}
