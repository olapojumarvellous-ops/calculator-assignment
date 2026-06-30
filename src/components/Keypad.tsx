import React from 'react';
import { StyleSheet, View, Text, Pressable } from 'react-native';
import { THEME } from '../theme';
import { BASIC_KEYS, SCIENTIFIC_KEYS, KeyConfig } from '../keyLayouts';
import { CalcButton } from './CalcButton';

interface KeypadProps {
  onOpenScientific: () => void;
  onKeyPress: (key: KeyConfig) => void;
}

export const Keypad: React.FC<KeypadProps> = ({
  onOpenScientific,
  onKeyPress,
}) => {
  return (
    <View style={styles.container}>
      {/* Segmented Mode Control */}
      <View style={styles.toggleContainer}>
        <View
          style={[
            styles.toggleButton,
            styles.activeToggle,
          ]}
        >
          <Text
            style={[
              styles.toggleText,
              styles.activeToggleText,
            ]}
          >
            Basic
          </Text>
        </View>

        <Pressable
          style={styles.toggleButton}
          onPress={onOpenScientific}
        >
          <Text style={styles.toggleText}>
            Scientific
          </Text>
        </Pressable>
      </View>

      {/* Basic Keys Panel */}
      <View style={styles.basicGrid}>
        {BASIC_KEYS.map((row, rowIndex) => (
          <View key={`basic-row-${rowIndex}`} style={styles.row}>
            {row.map((key, colIndex) => (
              <CalcButton
                key={`basic-key-${rowIndex}-${colIndex}`}
                label={key.label}
                type={key.type}
                onPress={() => onKeyPress(key)}
              />
            ))}
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 12, // Minimum 12px padding around keypad
    backgroundColor: THEME.colors.background,
    width: '100%',
  },
  toggleContainer: {
    flexDirection: 'row',
    backgroundColor: THEME.colors.surface,
    borderColor: THEME.colors.border,
    borderWidth: 1,
    borderRadius: 24,
    padding: 3,
    marginBottom: 16, // Padding between key groups
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
  },
  activeToggle: {
    backgroundColor: THEME.colors.accent,
  },
  toggleText: {
    fontFamily: THEME.typography.fontFamily,
    fontSize: 14,
    color: THEME.colors.textMuted,
    fontWeight: 'bold',
  },
  activeToggleText: {
    color: '#FFFFFF',
  },
  scientificGrid: {
    marginBottom: THEME.keyShape.gap, // Gap between panels
    gap: THEME.keyShape.gap,
  },
  basicGrid: {
    gap: THEME.keyShape.gap,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: THEME.keyShape.gap,
  },
});
