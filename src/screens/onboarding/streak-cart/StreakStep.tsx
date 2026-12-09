import React from 'react';
import { Text, View } from 'react-native';
import Svg, { Circle, Defs, Stop, LinearGradient } from 'react-native-svg';
import { FireSVG } from '../../../assets/svg';

interface StreakStepProps {
  index: number;
  isCompleted: boolean;
  isNext: boolean;
}

const StreakStep = ({ index, isCompleted, isNext }: StreakStepProps) => {
  const color = isCompleted || isNext ? 'red' : 'gray';

  console.log(color);
  return (
    <View style={{ alignItems: 'center' }}>
      <View
        style={{
          width: 50,
          height: 50,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Svg width={50} height={50} style={{ position: 'absolute' }}>
          <Defs>
            <LinearGradient id="fireGradient" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0%" stopColor="#FF6A55" />
              <Stop offset="100%" stopColor="#E83D46" />
            </LinearGradient>
          </Defs>

          <Circle
            cx={25}
            cy={25}
            r={24}
            fill={isCompleted ? 'url(#fireGradient)' : 'none'}
            stroke={isNext ? 'red' : isCompleted ? 'none' : 'gray'}
            strokeWidth={isNext ? 1.5 : 1}
            strokeDasharray={isNext ? '6 5' : undefined}
          />
        </Svg>

        <FireSVG
          width={30}
          height={30}
          fill="#FFFFFF"
          stroke={color}
          strokeWidth={isCompleted ? 0 : 0.5}
        />
      </View>

      <Text
        style={{
          color,
          opacity: isCompleted || isNext ? 1 : 0.3,
        }}
      >
        {isNext ? 'Next' : index + 1}
      </Text>
    </View>
  );
};

export default StreakStep;
