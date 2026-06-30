import React from 'react';
import { StyleSheet, View, Text, Modal, Pressable, ScrollView, Dimensions } from 'react-native';
import { THEME } from '../theme';
import { SCIENTIFIC_KEYS, KeyConfig } from '../keyLayouts';
import { CalcButton } from './CalcButton';

const { width: screenWidth } = Dimensions.get('window');
// Calculate optimized button size for modal width
const MODAL_PADDING = 16;
const GAP = THEME.keyShape.gap;
const NUM_COLS = 4;
const availableWidth = screenWidth - (MODAL_PADDING * 2) - (GAP * (NUM_COLS - 1));
const MODAL_BUTTON_SIZE = Math.floor(availableWidth / NUM_COLS);

interface ScientificModalProps {
  visible: boolean;
  onClose: () => void;
  onKeyPress: (key: KeyConfig) => void;
}

export const ScientificModal: React.FC<ScientificModalProps> = ({
  visible,
  onClose,
  onKeyPress,
}) => {
  return (
    <Modal
      transparent
      visible={visible}
      animationType="slide"
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.content} pointerEvents="auto">
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Scientific Keys</Text>
          </View>

          {/* Scrollable Keys Area */}
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.grid}>
              {SCIENTIFIC_KEYS.map((row, rowIndex) => (
                <View key={`sci-row-${rowIndex}`} style={styles.row}>
                  {row.map((key, colIndex) => (
                    <CalcButton
                      key={`sci-key-${rowIndex}-${colIndex}`}
                      label={key.label}
                      type={key.type}
                      onPress={() => onKeyPress(key)}
                      style={{
                        width: MODAL_BUTTON_SIZE,
                        height: MODAL_BUTTON_SIZE,
                      }}
                    />
                  ))}
                </View>
              ))}
            </View>
          </ScrollView>

          {/* Close Button */}
          <View style={styles.footer}>
            <Pressable style={styles.closeButton} onPress={onClose}>
              <Text style={styles.closeButtonText}>Done</Text>
            </Pressable>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'flex-end',
  },
  content: {
    width: '100%',
    backgroundColor: THEME.colors.background,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: THEME.colors.border,
    padding: MODAL_PADDING,
    paddingBottom: 34, // Safe padding at screen bottom
    maxHeight: '65%',
  },
  header: {
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontFamily: THEME.typography.fontFamily,
    fontSize: 18,
    fontWeight: 'bold',
    color: THEME.colors.text,
  },
  scrollView: {
    width: '100%',
  },
  scrollContent: {
    paddingBottom: 16,
  },
  grid: {
    gap: GAP,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: GAP,
  },
  footer: {
    marginTop: 16,
    width: '100%',
  },
  closeButton: {
    backgroundColor: THEME.colors.accent,
    borderRadius: THEME.keyShape.borderRadius,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  closeButtonText: {
    fontFamily: THEME.typography.fontFamily,
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
