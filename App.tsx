import { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { commonStyle } from './src/theme/style';
import RootNavigator from './src/navigation/RootNavigator';
import { initI18n } from './src/locales/i18n';

function App() {
  // const [isReadyI18n, setIsReadyI18n] = useState(false);

  // useEffect(() => {
  //   const initializeI18n = async () => {
  //     try {
  //       await initI18n();
  //     } catch (error) {
  //       console.log(error);
  //     } finally {
  //       setIsReadyI18n(true);
  //     }
  //   };

  //   initializeI18n();
  // }, []);

  // if (!isReadyI18n) {
  //   return (
  //     <GestureHandlerRootView style={commonStyle.flex1}>
  //       <SafeAreaProvider>
  //         <View style={[styles.loading, commonStyle.flex1]}>
  //           <ActivityIndicator size="large" color={'red'} />
  //         </View>
  //       </SafeAreaProvider>
  //     </GestureHandlerRootView>
  //   );
  // }

  return (
    <GestureHandlerRootView style={commonStyle.flex1}>
      <KeyboardProvider>
        <SafeAreaProvider>
          <NavigationContainer>
            <RootNavigator />
          </NavigationContainer>
        </SafeAreaProvider>
      </KeyboardProvider>
    </GestureHandlerRootView>
  );
}

export default App;

const styles = StyleSheet.create({
  loading: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
