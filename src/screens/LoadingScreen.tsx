import { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';

export const LoadingScreen = () => {
  const rotation = useRef(new Animated.Value(0)).current;
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const spinLoop = Animated.loop(
      Animated.timing(rotation, {
        toValue: 1,
        duration: 1200,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );

    const pulseLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1.15,
          duration: 800,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 1,
          duration: 800,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    );

    spinLoop.start();
    pulseLoop.start();

    return () => {
      spinLoop.stop();
      pulseLoop.stop();
    };
  }, [pulse, rotation]);

  const spin = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View className="flex-1 bg-[#f4f5f9] items-center justify-center px-10">
      <View className="absolute inset-0 opacity-30">
        <View className="absolute top-10 right-10 w-40 h-40 rounded-full bg-[#FECACA]" />
        <View className="absolute bottom-16 left-8 w-48 h-48 rounded-full bg-[#C4B5FD]" />
      </View>
      <View className="items-center">
        <Animated.View style={[styles.spinner, { transform: [{ rotate: spin }] }]} />
        <Animated.View style={[styles.glow, { transform: [{ scale: pulse }] }]} />
      </View>
      <Animated.Text style={[styles.brand, { transform: [{ scale: pulse }] }]}>OPEN FINANCES</Animated.Text>
      <Text className="text-gray-900 text-2xl font-semibold mt-2">Simulando Cetes</Text>
      <Text className="text-gray-500 mt-2 text-center">
        Preparando tu tablero personalizado con datos de portafolio y oportunidades de inversión.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  spinner: {
    width: 112,
    height: 112,
    borderRadius: 9999,
    borderWidth: 6,
    borderColor: '#7C3AED',
    borderTopColor: '#F97316',
    backgroundColor: '#fff',
    shadowColor: '#7C3AED',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
  },
  brand: {
    color: '#94a3b8',
    marginTop: 32,
    fontSize: 14,
    letterSpacing: 4,
  },
  glow: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 9999,
    backgroundColor: '#FDE68A',
    opacity: 0.2,
    top: -20,
  },
});
