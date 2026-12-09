import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Lucide } from '@react-native-vector-icons/lucide/static';

import { FireSVG } from '../../../assets/svg';
import { OrderStreak, STATUS } from '../../../constants';
import StreakContent from './streak-content/StreakContent';

interface OrderStreakProps {
  data: OrderStreak;
}

const OrderStreakCard = ({ data }: OrderStreakProps) => {
  const target = Math.min(Math.max(data.target, 1), 10);
  const completedCount =
    data.status === STATUS.COMPLETED ? target : Math.min(Math.max(data.currentCount, 0), target);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.cardWrapper}>
        <LinearGradient
          colors={['#FFF6F4', '#FFFFFF']}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
        />
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <FireSVG width={20} height={20} color="red" fill="red" />
            <Text style={styles.title}>Order Streak</Text>
          </View>
          {completedCount === target ? (
            <Text style={{ color: 'green' }}>Completed</Text>
          ) : (
            <View style={styles.headerRight}>
              <Lucide name="clock" size={15} color="gray" />
              <Text style={{ color: 'gray' }}>Ends {data.endTime}</Text>
            </View>
          )}
        </View>

        {/* Main content */}
        <StreakContent target={target} completedCount={completedCount} variant={data.variant} />

        <Text style={styles.message}>{data.message}</Text>
      </View>
    </SafeAreaView>
  );
};

export default OrderStreakCard;

const styles = StyleSheet.create({
  cardWrapper: {
    marginHorizontal: 25,
    marginTop: 20,
    paddingHorizontal: 10,
    paddingVertical: 16,
    borderWidth: 1,
    borderRadius: 20,
    borderColor: 'green',
    overflow: 'hidden',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
    width: '100%',
  },
  message: {
    // paddingBottom: 10,
  },
  stepWrapperStreak: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
});
