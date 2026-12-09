import { StyleSheet, Text, View } from 'react-native';
import React from 'react';

type StreakV3Props = {
  target: number;
  completedCount: number;
};

const StreakV3 = ({ target, completedCount }: StreakV3Props) => {
  return (
    <View>
      <Text>StreakV3</Text>
    </View>
  );
};

export default StreakV3;

const styles = StyleSheet.create({});
