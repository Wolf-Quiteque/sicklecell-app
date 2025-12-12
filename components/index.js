// Card.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Shadows, Gradients } from '../constants/Theme';

export const Card = React.forwardRef(({ children, style, onPress, gradient = false }, ref) => {
  const Container = onPress ? TouchableOpacity : View;

  if (gradient) {
    return (
      <Container ref={ref} onPress={onPress} style={[styles.gradientCard, style]}>
        <LinearGradient
          colors={Gradients.primary}
          start={[0, 0]}
          end={[1, 1]}
          style={styles.gradient}
        >
          {children}
        </LinearGradient>
      </Container>
    );
  }

  return (
    <Container ref={ref} onPress={onPress} style={[styles.card, style]}>
      {children}
    </Container>
  );
});

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,
    ...Shadows.medium,
  },
  gradientCard: {
    borderRadius: 16,
    overflow: 'hidden',
    ...Shadows.medium,
  },
  gradient: {
    padding: 16,
  },
});

// ProgressCircle.js
import Svg, { Circle } from 'react-native-svg';

export const ProgressCircle = React.forwardRef(({ progress, size = 80, strokeWidth = 8, children }, ref) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <View ref={ref} style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size}>
        <Circle
          stroke={Colors.border}
          fill="none"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
        />
        <Circle
          stroke={Colors.primary}
          fill="none"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
      <View style={{ position: 'absolute' }}>
        {children}
      </View>
    </View>
  );
});

// Badge.js
export const Badge = React.forwardRef(({ icon, color, size = 60, locked = false }, ref) => (
  <View ref={ref} style={[
    badgeStyles.container,
    { width: size, height: size, backgroundColor: color + '20' }
  ]}>
    <Ionicons
      name={icon}
      size={size * 0.5}
      color={locked ? Colors.textSecondary : color}
    />
    {locked && (
      <Ionicons
        name="lock-closed"
        size={size * 0.3}
        color={Colors.textSecondary}
        style={badgeStyles.lock}
      />
    )}
  </View>
));

const badgeStyles = StyleSheet.create({
  container: {
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 8,
  },
  lock: {
    position: 'absolute',
    bottom: -5,
    right: -5,
  },
});
