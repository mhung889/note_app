import React from 'react';
import { View, StyleSheet, Text, Image } from 'react-native';
import Svg, { Circle, Path, G } from 'react-native-svg';
import { Lucide } from '@react-native-vector-icons/lucide';

import { WalletImage } from '../../../../../assets/images';

type StreakV2Props = {
  target: number;
  completedCount: number;
};

const SIZE = 140;
const CENTER = SIZE / 2;
const RADIUS = 55;
const STROKE_WIDTH = 16;

const TOTAL_DASH = 10;
const DASH_RATIO = 0.7;

const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const SEGMENT_LENGTH = CIRCUMFERENCE / TOTAL_DASH;
const DASH_LENGTH = SEGMENT_LENGTH * DASH_RATIO;
const GAP_LENGTH = SEGMENT_LENGTH - DASH_LENGTH;

function createArcPath(
  cx: number,
  cy: number,
  radius: number,
  startAngle: number,
  endAngle: number,
) {
  const toRadians = (angle: number) => (angle * Math.PI) / 180;

  const startX = cx + radius * Math.cos(toRadians(startAngle));
  const startY = cy + radius * Math.sin(toRadians(startAngle));

  const endX = cx + radius * Math.cos(toRadians(endAngle));
  const endY = cy + radius * Math.sin(toRadians(endAngle));

  const largeArcFlag = endAngle - startAngle > 180 ? 1 : 0;

  return `M ${startX} ${startY}
          A ${radius} ${radius} 0 ${largeArcFlag} 1 ${endX} ${endY}`;
}

export default function StreakV2({ target, completedCount }: StreakV2Props) {
  const total = Math.max(1, target);
  const completed = Math.min(Math.max(0, completedCount), total);

  const segmentAngle = 360 / total;
  const dashAngle = segmentAngle * DASH_RATIO;

  return (
    <View style={styles.container}>
      {/* Streak Circle */}
      <View style={styles.circleContainer}>
        <Svg width={SIZE} height={SIZE}>
          <G rotation={-120} origin={`${CENTER}, ${CENTER}`}>
            <Circle
              cx={CENTER}
              cy={CENTER}
              r={RADIUS}
              fill="none"
              stroke="#E5E5E5"
              strokeWidth={STROKE_WIDTH}
              strokeDasharray={`${DASH_LENGTH} ${GAP_LENGTH}`}
            />
          </G>

          {Array.from({ length: completed }, (_, index) => {
            const startAngle = -90 + index * segmentAngle + (segmentAngle - dashAngle) / 2;
            const endAngle = startAngle + dashAngle;

            return (
              <Path
                key={index}
                d={createArcPath(CENTER, CENTER, RADIUS, startAngle, endAngle)}
                fill="none"
                stroke={completed === total ? 'green' : '#EF4444'}
                strokeWidth={STROKE_WIDTH}
                strokeLinecap="butt"
              />
            );
          })}
        </Svg>

        {completed === total ? (
          <Lucide name="check" size={40} color={'green'} style={styles.circleText} />
        ) : (
          <View style={styles.circleText}>
            <Text style={styles.completedText}>{completed}</Text>
            <Text style={styles.totalText}>of {total}</Text>
          </View>
        )}
      </View>

      {/* Reward */}
      <View style={styles.rewardContainer}>
        <Image source={WalletImage} style={styles.walletImage} />
        <View style={styles.infoTextContainer}>
          <Text style={styles.infoTitle}>Win</Text>
          <Text style={styles.infoValue}>100</Text>
        </View>
      </View>

      {completed === total ? (
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'red',
            height: 140,
            borderRadius: 10,
          }}
        >
          <Lucide name="check" color={'green'} size={30} />
          <Text style={{ textAlign: 'center' }} numberOfLines={1}>
            In your wallet
          </Text>
        </View>
      ) : (
        <View style={styles.timeContainer}>
          <Lucide name="clock" size={20} color="gray" />
          <Text style={styles.infoValue}>5 days</Text>
          <Text style={styles.infoTitle}>left</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    gap: 5,
  },

  // Circle
  circleContainer: {
    width: SIZE,
    height: SIZE,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },

  circleText: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },

  completedText: {
    fontSize: 30,
    fontWeight: '800',
    color: '#EF4444',
    includeFontPadding: false,
  },

  ofText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#777777',
    includeFontPadding: false,
  },

  totalText: {
    fontSize: 19,
    fontWeight: '600',
    color: '#333333',
    includeFontPadding: false,
  },

  // Reward
  rewardContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },

  walletImage: {
    width: 70,
    height: 70,
    resizeMode: 'contain',
  },

  // Time
  timeContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: 'red',
    height: 140,
  },

  infoTextContainer: {
    alignItems: 'flex-start',
    justifyContent: 'center',
  },

  infoTitle: {
    fontSize: 13,
    color: '#777777',
    fontWeight: '400',
  },

  infoValue: {
    fontSize: 17,
    color: '#333333',
    fontWeight: '700',
  },
});
