import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, Modal, TextInput, Pressable, ScrollView } from 'react-native';
import { THEME } from '../theme';
import { permutations, combinations, computeStats, cleanFloat } from '../mathEngine';

interface InputModalProps {
  visible: boolean;
  type: 'nPr' | 'nCr' | 'STAT' | 'none';
  onClose: () => void;
  onConfirm: (value: string) => void;
}

export const InputModal: React.FC<InputModalProps> = ({
  visible,
  type,
  onClose,
  onConfirm,
}) => {
  const [nInput, setNInput] = useState('');
  const [rInput, setRInput] = useState('');
  const [statInput, setStatInput] = useState('');
  const [error, setError] = useState('');
  const [statResults, setStatResults] = useState<{ mean: number; variance: number; stdDev: number } | null>(null);

  // Reset inputs when modal opens/closes or changes type
  useEffect(() => {
    setNInput('');
    setRInput('');
    setStatInput('');
    setError('');
    setStatResults(null);
  }, [visible, type]);

  const handleConfirm = () => {
    setError('');
    try {
      if (type === 'nPr' || type === 'nCr') {
        const n = parseInt(nInput, 10);
        const r = parseInt(rInput, 10);
        
        if (isNaN(n) || isNaN(r)) {
          setError('Please enter valid integers.');
          return;
        }
        
        if (n < 0 || r < 0) {
          setError('Inputs must be non-negative.');
          return;
        }
        
        if (r > n) {
          setError('r cannot be greater than n.');
          return;
        }

        const resultValue = type === 'nPr' 
          ? permutations(n, r) 
          : combinations(n, r);
        
        onConfirm(cleanFloat(resultValue).toString());
      } else if (type === 'STAT') {
        if (!statInput.trim()) {
          setError('Please enter some numbers.');
          return;
        }
        
        // Parse comma-separated list of numbers
        const parts = statInput.split(',');
        const numbers: number[] = [];
        for (const p of parts) {
          const trimmed = p.trim();
          if (trimmed === '') continue;
          const num = parseFloat(trimmed);
          if (isNaN(num)) {
            setError(`"${trimmed}" is not a valid number.`);
            return;
          }
          numbers.push(num);
        }

        if (numbers.length === 0) {
          setError('Please enter at least one number.');
          return;
        }

        const stats = computeStats(numbers);
        setStatResults({
          mean: cleanFloat(stats.mean),
          variance: cleanFloat(stats.variance),
          stdDev: cleanFloat(stats.stdDev),
        });
      }
    } catch (e: any) {
      setError(e.message || 'An error occurred.');
    }
  };

  const handleInsertStatValue = (val: number) => {
    onConfirm(val.toString());
  };

  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.content} pointerEvents="auto">
          {/* Header */}
          <Text style={styles.title}>
            {type === 'nPr' && 'Permutations (nPr)'}
            {type === 'nCr' && 'Combinations (nCr)'}
            {type === 'STAT' && 'Statistics Helper'}
          </Text>

          <ScrollView contentContainerStyle={styles.scrollBody} keyboardShouldPersistTaps="handled">
            {/* Input Fields for nPr / nCr */}
            {(type === 'nPr' || type === 'nCr') && (
              <View style={styles.form}>
                <View style={styles.inputGroup}>
                  <Text style={styles.label}>Enter n (total items):</Text>
                  <TextInput
                    style={styles.input}
                    value={nInput}
                    onChangeText={setNInput}
                    keyboardType="number-pad"
                    placeholder="e.g. 5"
                    placeholderTextColor={THEME.colors.textMuted}
                  />
                </View>
                <View style={styles.inputGroup}>
                  <Text style={styles.label}>Enter r (items chosen):</Text>
                  <TextInput
                    style={styles.input}
                    value={rInput}
                    onChangeText={setRInput}
                    keyboardType="number-pad"
                    placeholder="e.g. 2"
                    placeholderTextColor={THEME.colors.textMuted}
                  />
                </View>
              </View>
            )}

            {/* Input Field for STAT */}
            {type === 'STAT' && !statResults && (
              <View style={styles.form}>
                <Text style={styles.label}>Enter comma-separated values:</Text>
                <TextInput
                  style={[styles.input, styles.textArea]}
                  value={statInput}
                  onChangeText={setStatInput}
                  multiline
                  numberOfLines={3}
                  placeholder="e.g. 10, 20.5, 30, -5"
                  placeholderTextColor={THEME.colors.textMuted}
                />
              </View>
            )}

            {/* STAT Results View */}
            {type === 'STAT' && statResults && (
              <View style={styles.resultsContainer}>
                <Text style={styles.resultsHeader}>Results:</Text>
                
                <View style={styles.resultItem}>
                  <View>
                    <Text style={styles.resultLabel}>Mean:</Text>
                    <Text style={styles.resultValue}>{statResults.mean}</Text>
                  </View>
                  <Pressable 
                    style={styles.insertButton} 
                    onPress={() => handleInsertStatValue(statResults.mean)}
                  >
                    <Text style={styles.insertButtonText}>Insert</Text>
                  </Pressable>
                </View>

                <View style={styles.resultItem}>
                  <View>
                    <Text style={styles.resultLabel}>Variance (σ²):</Text>
                    <Text style={styles.resultValue}>{statResults.variance}</Text>
                  </View>
                  <Pressable 
                    style={styles.insertButton} 
                    onPress={() => handleInsertStatValue(statResults.variance)}
                  >
                    <Text style={styles.insertButtonText}>Insert</Text>
                  </Pressable>
                </View>

                <View style={styles.resultItem}>
                  <View>
                    <Text style={styles.resultLabel}>Std Deviation (σ):</Text>
                    <Text style={styles.resultValue}>{statResults.stdDev}</Text>
                  </View>
                  <Pressable 
                    style={styles.insertButton} 
                    onPress={() => handleInsertStatValue(statResults.stdDev)}
                  >
                    <Text style={styles.insertButtonText}>Insert</Text>
                  </Pressable>
                </View>
              </View>
            )}

            {/* Error Message */}
            {error ? <Text style={styles.errorText}>{error}</Text> : null}
          </ScrollView>

          {/* Action Buttons */}
          <View style={styles.footer}>
            <Pressable style={styles.cancelButton} onPress={onClose}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </Pressable>
            
            {/* Show calculate / confirm button if we are not looking at finalized STAT results */}
            {!(type === 'STAT' && statResults) && (
              <Pressable style={styles.confirmButton} onPress={handleConfirm}>
                <Text style={styles.confirmButtonText}>
                  {type === 'STAT' ? 'Calculate' : 'Confirm'}
                </Text>
              </Pressable>
            )}
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  content: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: THEME.colors.background,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    padding: 20,
    overflow: 'hidden',
  },
  title: {
    fontFamily: THEME.typography.fontFamily,
    fontSize: 20,
    fontWeight: 'bold',
    color: THEME.colors.text,
    marginBottom: 16,
    textAlign: 'center',
  },
  scrollBody: {
    paddingVertical: 4,
  },
  form: {
    width: '100%',
  },
  inputGroup: {
    marginBottom: 12,
  },
  label: {
    fontFamily: THEME.typography.fontFamily,
    fontSize: 14,
    color: THEME.colors.text,
    marginBottom: 6,
  },
  input: {
    backgroundColor: THEME.colors.surface,
    borderColor: THEME.colors.border,
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    color: THEME.colors.text,
    fontFamily: THEME.typography.fontFamily,
    fontSize: 16,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  errorText: {
    fontFamily: THEME.typography.fontFamily,
    color: '#FF6B6B',
    fontSize: 13,
    marginTop: 8,
    textAlign: 'center',
  },
  resultsContainer: {
    width: '100%',
    backgroundColor: THEME.colors.surface,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    padding: 12,
    marginTop: 4,
  },
  resultsHeader: {
    fontFamily: THEME.typography.fontFamily,
    fontSize: 16,
    fontWeight: 'bold',
    color: THEME.colors.accent,
    marginBottom: 10,
  },
  resultItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: THEME.colors.border,
    paddingVertical: 8,
  },
  resultLabel: {
    fontFamily: THEME.typography.fontFamily,
    fontSize: 12,
    color: THEME.colors.textMuted,
  },
  resultValue: {
    fontFamily: THEME.typography.fontFamily,
    fontSize: 16,
    fontWeight: 'bold',
    color: THEME.colors.text,
    marginTop: 2,
  },
  insertButton: {
    backgroundColor: THEME.colors.accent,
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  insertButtonText: {
    fontFamily: THEME.typography.fontFamily,
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 20,
    gap: 12,
  },
  cancelButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: THEME.colors.border,
  },
  cancelButtonText: {
    fontFamily: THEME.typography.fontFamily,
    color: THEME.colors.textMuted,
    fontSize: 14,
    fontWeight: '600',
  },
  confirmButton: {
    backgroundColor: THEME.colors.accent,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  confirmButtonText: {
    fontFamily: THEME.typography.fontFamily,
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});
