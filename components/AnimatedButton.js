import React, { useRef } from 'react';
import { TouchableOpacity, Animated } from 'react-native';

const AnimatedTouch = Animated.createAnimatedComponent(TouchableOpacity);

export default function AnimatedButton({ children, onPress, style, activeScale = 0.95, activeOpacity = 0.6, disabled = false, ...props }) {
  const scale = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    if (disabled) return;
    Animated.timing(scale, {
      toValue: activeScale,
      duration: 80,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    if (disabled) return;
    Animated.spring(scale, {
      toValue: 1,
      friction: 5,
      tension: 50,
      useNativeDriver: true,
    }).start();
  };

  return (
    <AnimatedTouch
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={activeOpacity}
      style={[style, { transform: [{ scale }] }]}
      disabled={disabled}
      {...props}
    >
      {children}
    </AnimatedTouch>
  );
}
