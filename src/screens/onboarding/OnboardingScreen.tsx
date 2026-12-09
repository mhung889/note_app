// import { StyleSheet, Text, View } from 'react-native';
// import React from 'react';
// import { FireSVG } from '../../assets/svg';
// import { Lucide } from '@react-native-vector-icons/lucide/static';
// import LinearGradient from 'react-native-linear-gradient';
// import Svg, { Circle } from 'react-native-svg';

// export const DottedCircle = () => {
//   return (
//     <Svg width={100} height={100}>
//       <Circle
//         cx={50}
//         cy={50}
//         r={45}
//         fill="none"
//         stroke="red"
//         // strokeWidth={2}
//         strokeDasharray="6 8"
//       />
//     </Svg>
//   );
// };

// export const LineSpace = () => {
//   return (
//     <View
//       style={{
//         flexDirection: 'row',
//         alignItems: 'center',
//         gap: 5,
//         marginHorizontal: 5,
//         bottom: 3,
//         width: 40,
//       }}
//     >
//       <View style={{ opacity: 0.3, backgroundColor: 'black', width: 4, height: 2 }}></View>
//       <View style={{ width: 8, opacity: 0.3, height: 2, backgroundColor: 'black' }}></View>
//       <View style={{ width: 8, opacity: 0.3, height: 2, backgroundColor: 'black' }}></View>
//       <View style={{ opacity: 0.3, backgroundColor: 'black', width: 4, height: 2 }}></View>
//     </View>
//   );
// };

// export const LineSpaceComplete = () => {
//   return (
//     <View
//       style={{
//         marginHorizontal: 5,
//         bottom: 3,
//         width: 40,
//         backgroundColor: 'red',
//         height: 2,
//       }}
//     ></View>
//   );
// };

// const OnboardingScreen = () => {
//   return (
//     <>
//       <LinearGradient
//         colors={['#FFF6F4', '#FFFFFF']}
//         style={styles.streakContainer}
//         start={{ x: 0, y: 0 }}
//         end={{ x: 0, y: 1 }}
//       >
//         {/* header */}
//         <View
//           style={{
//             flexDirection: 'row',
//             alignItems: 'center',
//             justifyContent: 'space-between',
//             paddingHorizontal: 10,
//           }}
//         >
//           <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
//             <FireSVG width={20} height={20} color={'red'} fill={'red'} />
//             <Text style={{ fontSize: 16, fontWeight: '700' }}>{'Order Streak'}</Text>
//           </View>

//           <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
//             <Lucide name="clock" size={15} color="gray" />
//             <Text style={{ color: 'gray' }}>{'7 days'}</Text>
//           </View>
//         </View>

//         <View style={{ justifyContent: 'center', alignItems: 'center' }}>
//           <View
//             style={{
//               marginVertical: 20,
//               flexDirection: 'row',
//               alignItems: 'center',
//             }}
//           >
//             {/* item 1 */}
//             <View style={{ alignItems: 'center' }}>
//               <View
//                 style={{
//                   width: 50,
//                   height: 50,
//                   justifyContent: 'center',
//                   alignItems: 'center',
//                 }}
//               >
//                 <Svg width={50} height={50} style={{ position: 'absolute' }}>
//                   <Circle
//                     cx={25}
//                     cy={25}
//                     r={25}
//                     fill="none"
//                     stroke="red"
//                     strokeWidth={1.5}
//                     strokeDasharray="6 5"
//                   />
//                 </Svg>

//                 <FireSVG width={30} height={30} fill={'#FFFFFF'} strokeWidth={0.5} stroke={'red'} />
//               </View>

//               <Text style={{ color: 'red' }}>{'Next'}</Text>
//             </View>

//             <LineSpace />

//             {/* Item 2 */}
//             <View style={{ alignItems: 'center', opacity: 0.3 }}>
//               <View
//                 style={{
//                   width: 50,
//                   height: 50,
//                   justifyContent: 'center',
//                   alignItems: 'center',
//                 }}
//               >
//                 <Svg width={50} height={50} style={{ position: 'absolute' }}>
//                   <Circle cx={25} cy={25} r={25} fill="none" stroke="gray" />
//                 </Svg>

//                 <FireSVG
//                   width={30}
//                   height={30}
//                   fill={'#FFFFFF'}
//                   strokeWidth={0.5}
//                   stroke={'gray'}
//                 />
//               </View>
//               <Text>{'2'}</Text>
//             </View>

//             <LineSpace />

//             {/* Item 3 */}
//             <View style={{ alignItems: 'center', opacity: 0.3 }}>
//               <View
//                 style={{
//                   width: 50,
//                   height: 50,
//                   justifyContent: 'center',
//                   alignItems: 'center',
//                 }}
//               >
//                 <Svg width={50} height={50} style={{ position: 'absolute' }}>
//                   <Circle cx={25} cy={25} r={25} fill="none" stroke="gray" />
//                 </Svg>

//                 <FireSVG
//                   width={30}
//                   height={30}
//                   fill={'#FFFFFF'}
//                   strokeWidth={0.5}
//                   stroke={'gray'}
//                 />
//               </View>
//               <Text>{'3'}</Text>
//             </View>

//             <LineSpace />

//             {/* Item 4 */}
//             <View style={{ alignItems: 'center' }}>
//               <View
//                 style={{
//                   width: 50,
//                   height: 50,
//                   justifyContent: 'center',
//                   alignItems: 'center',
//                 }}
//               >
//                 <Svg width={50} height={50} style={{ position: 'absolute' }}>
//                   <Circle cx={25} cy={25} r={24} fill="blue" stroke="blue" strokeWidth={1} />
//                 </Svg>

//                 <Lucide name="credit-card" size={20} color={'white'} />
//               </View>
//               <Text style={{ color: 'blue', fontWeight: 'bold' }}>{'SAR 15'}</Text>
//             </View>
//           </View>
//         </View>

//         <Text style={{ paddingBottom: 16 }}>
//           Place 3 successful orders of SAR 15 or more within 7 days to get SAR 15 in your wallet
//         </Text>
//       </LinearGradient>

//       {/* Streak 2 */}
//       <LinearGradient
//         colors={['#FFF6F4', '#FFFFFF']}
//         style={styles.streakContainer}
//         start={{ x: 0, y: 0 }}
//         end={{ x: 0, y: 1 }}
//       >
//         {/* header */}
//         <View
//           style={{
//             flexDirection: 'row',
//             alignItems: 'center',
//             justifyContent: 'space-between',
//             paddingHorizontal: 10,
//           }}
//         >
//           <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
//             <FireSVG width={20} height={20} color={'red'} fill={'red'} />
//             <Text style={{ fontSize: 16, fontWeight: '700' }}>{'Order Streak'}</Text>
//           </View>

//           <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
//             <Lucide name="clock" size={15} color="gray" />
//             <Text style={{ color: 'gray' }}>{'Ends 12 Nov'}</Text>
//           </View>
//         </View>

//         <View style={{ justifyContent: 'center', alignItems: 'center' }}>
//           <View
//             style={{
//               marginVertical: 20,
//               flexDirection: 'row',
//               alignItems: 'center',
//             }}
//           >
//             {/* item 1 */}
//             <View style={{ alignItems: 'center' }}>
//               <View
//                 style={{
//                   width: 50,
//                   height: 50,
//                   justifyContent: 'center',
//                   alignItems: 'center',
//                 }}
//               >
//                 <Svg width={50} height={50} style={{ position: 'absolute' }}>
//                   <Circle cx={25} cy={25} r={25} fill="red" />
//                 </Svg>

//                 <FireSVG width={30} height={30} fill={'#FFFFFF'} />
//               </View>

//               <Text>{'1'}</Text>
//             </View>

//             {/* <LineSpace /> */}
//             <LineSpaceComplete />

//             {/* Item 2 */}
//             <View style={{ alignItems: 'center' }}>
//               <View
//                 style={{
//                   width: 50,
//                   height: 50,
//                   justifyContent: 'center',
//                   alignItems: 'center',
//                 }}
//               >
//                 <Svg width={50} height={50} style={{ position: 'absolute' }}>
//                   <Circle
//                     cx={25}
//                     cy={25}
//                     r={25}
//                     fill="none"
//                     stroke="red"
//                     strokeWidth={1.5}
//                     strokeDasharray={'6 5'}
//                   />
//                 </Svg>

//                 <FireSVG width={30} height={30} fill={'#FFFFFF'} strokeWidth={0.5} stroke={'red'} />
//               </View>
//               <Text style={{ color: 'red' }}>{'Next'}</Text>
//             </View>

//             <LineSpace />

//             {/* Item 3 */}
//             <View style={{ alignItems: 'center', opacity: 0.3 }}>
//               <View
//                 style={{
//                   width: 50,
//                   height: 50,
//                   justifyContent: 'center',
//                   alignItems: 'center',
//                 }}
//               >
//                 <Svg width={50} height={50} style={{ position: 'absolute' }}>
//                   <Circle cx={25} cy={25} r={25} fill="none" stroke="gray" />
//                 </Svg>

//                 <FireSVG
//                   width={30}
//                   height={30}
//                   fill={'#FFFFFF'}
//                   strokeWidth={0.5}
//                   stroke={'gray'}
//                 />
//               </View>
//               <Text>{'3'}</Text>
//             </View>

//             <LineSpace />

//             {/* Item 4 */}
//             <View style={{ alignItems: 'center' }}>
//               <View
//                 style={{
//                   width: 50,
//                   height: 50,
//                   justifyContent: 'center',
//                   alignItems: 'center',
//                 }}
//               >
//                 <Svg width={50} height={50} style={{ position: 'absolute' }}>
//                   <Circle cx={25} cy={25} r={24} fill="blue" stroke="blue" strokeWidth={1} />
//                 </Svg>

//                 <Lucide name="credit-card" size={20} color={'white'} />
//               </View>
//               <Text style={{ color: 'blue', fontWeight: 'bold' }}>{'SAR 15'}</Text>
//             </View>
//           </View>
//         </View>

//         <Text style={{ paddingBottom: 16 }}>
//           2 more successful orders of SAR 35 or more by 12 Nov to get SAR 15 in your wallet
//         </Text>
//       </LinearGradient>
//     </>
//   );
// };

// export default OnboardingScreen;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },

//   // order streak 1
//   streakContainer: {
//     marginHorizontal: 25,
//     marginTop: 50,
//     borderWidth: 1,
//     borderRadius: 20,
//     borderColor: 'green',
//   },
// });

import React from 'react';
import OrderStreakCard from './streak-cart/OrderStreakCard';
import { OrderStreak, STATUS } from '../../constants';

const OnboardingScreen = () => {
  // Streak V1
  // const data: OrderStreak = {
  //   message: '2 more successful orders...',
  //   endTime: '12 Nov',
  //   target: 3,
  //   currentCount: 4,
  //   status: STATUS.PROGRESS,
  //   variant: 'streak_v1',
  // };

  //Streak V2
  const data: OrderStreak = {
    message: '2 more successful orders...',
    endTime: '12 Nov',
    target: 10,
    currentCount: 6,
    status: STATUS.PROGRESS,
    variant: 'streak_v2',
  };

  // console.log(Array.from({ length: 3 }, (v, i) => i));

  return <OrderStreakCard data={data} />;
};

export default OnboardingScreen;
