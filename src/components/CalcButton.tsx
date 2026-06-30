import React from 'react';
import { StyleSheet, Text, Pressable, Dimensions, ViewStyle, TextStyle } from 'react-native';
import { THEME } from '../theme';

// Calculate responsive button size
const screenWidth = Dimensions.get('window').width;
const KEYPAD_PADDING = 12;
const GAP = THEME.keyShape.gap;
const NUM_COLS = 4;
const availableWidth = screenWidth - (KEYPAD_PADDING * 2) - (GAP * (NUM_COLS - 1));
export const BUTTON_SIZE = Math.floor(availableWidth / NUM_COLS);

interface CalcButtonProps {
  label: string;
  onPress: () => void;
  type?: 'digit' | 'operator' | 'special' | 'function' | 'modal' | 'accent';
  isActive?: boolean;
  style?: ViewStyle;
}

export const CalcButton: React.FC<CalcButtonProps> = ({
  label,
  onPress,
  type = 'digit',
  isActive = false,
  style,
}) => {
  // Determine backgrounds and text colors based on button state and type
  let buttonBg = THEME.colors.surface;
  let textColor = THEME.colors.text;

  if (isActive) {
    buttonBg = THEME.colors.accent;
    textColor = '#FFFFFF';
  } else if (type === 'accent') {
    // Equals button
    buttonBg = THEME.colors.accent;
    textColor = '#FFFFFF';
  } else if (type === 'operator') {
    textColor = THEME.colors.accent;
  } else if (type === 'function') {
    textColor = THEME.colors.accent;
  } else if (type === 'special') {
    textColor = '#FF6B6B'; // Make AC/DEL clear/delete stand out subtly
  }

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: buttonBg,
          opacity: pressed ? 0.75 : 1.0,
          transform: [{ scale: pressed ? 0.95 : 1.0 }],
        },
        THEME.keyShape.shadow,
        style,
      ]}
    >
      <Text style={[styles.text, { color: textColor }]}>
        {label}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
    borderRadius: THEME.keyShape.borderRadius,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  text: {
    fontFamily: THEME.typography.fontFamily,
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
  },
});
