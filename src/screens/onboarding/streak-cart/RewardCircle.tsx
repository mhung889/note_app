import { Lucide } from '@react-native-vector-icons/lucide';
import { Text, View } from 'react-native';
import { Circle, Defs, LinearGradient, Stop, Svg } from 'react-native-svg';

interface RewardCircleProps {
  isCompleted: boolean;
}

export const RewardCircle = ({ isCompleted }: RewardCircleProps) => {
  const color = isCompleted ? 'green' : 'blue';

  return (
    <View style={{ alignItems: 'center' }}>
      <View
        style={{
          width: 50,
          height: 50,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Svg width={50} height={50} style={{ position: 'absolute' }}>
          <Defs>
            <LinearGradient id="fireGradient" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="60%" stopColor="#45BE7E" />
              <Stop offset="100%" stopColor="#26734C " />
            </LinearGradient>
          </Defs>

          <Circle cx={25} cy={25} r={24} fill={isCompleted ? 'url(#fireGradient)' : 'blue'} />
        </Svg>
        <Lucide name={isCompleted ? 'check' : 'credit-card'} size={25} color={'white'} />
      </View>

      <Text style={{ color, fontWeight: 'bold' }}>SAR 15</Text>
    </View>
  );
};
