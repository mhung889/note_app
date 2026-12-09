import React from 'react';
import { Text, type TextProps } from 'react-native';
import { fonts } from '../../theme/font';

type AppTextProps = TextProps & {
  fontFamily: string;
};

export default function AppText({
  style,
  fontFamily = fonts.PlusJakartaSansLight,
  ...props
}: AppTextProps) {
  return <Text {...props} style={[{ fontFamily }, style]} />;
}
