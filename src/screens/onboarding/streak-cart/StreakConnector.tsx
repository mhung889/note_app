import { View } from 'react-native';

interface StreakConnectorProps {
  isCompleted: boolean;
}

const StreakConnector = ({ isCompleted }: StreakConnectorProps) => {
  return (
    <View
      style={{
        flex: 1,
        height: 2,
        marginHorizontal: 3,
        backgroundColor: isCompleted ? 'red' : 'gray',
        opacity: isCompleted ? 1 : 0.3,
        marginBottom: 20,
      }}
    />
  );
};

export default StreakConnector;
