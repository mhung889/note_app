import React from 'react';
import { StyleSheet, View } from 'react-native';

import StreakStep from '../../StreakStep';
import { RewardCircle } from '../../RewardCircle';
import StreakConnector from '../../StreakConnector';

type StreakV1Props = {
  target: number;
  completedCount: number;
};

const StreakV1 = ({ target, completedCount }: StreakV1Props) => {
  return (
    <View style={styles.progressRow}>
      {Array.from({ length: target }, (_, index) => {
        const isCompleted = index < completedCount;
        const isNext = index === completedCount && completedCount < target;

        return (
          <View key={index} style={styles.stepWrapperStreak}>
            <StreakStep index={index} isCompleted={isCompleted} isNext={isNext} />
            <StreakConnector isCompleted={isCompleted} />
          </View>
        );
      })}
      <RewardCircle isCompleted={completedCount === target} />
    </View>
  );
};

export default StreakV1;

const styles = StyleSheet.create({
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
    width: '100%',
  },
  message: {
    paddingBottom: 10,
  },
  stepWrapperStreak: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
});
