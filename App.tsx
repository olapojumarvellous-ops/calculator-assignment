import React, { useState } from 'react';
import { StyleSheet, View, SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useFonts, FiraCode_400Regular } from '@expo-google-fonts/fira-code';

import { THEME } from './src/theme';
import { tokenize } from './src/mathEngine';
import { KeyConfig } from './src/keyLayouts';
import { Display } from './src/components/Display';
import { Keypad } from './src/components/Keypad';
import { InputModal } from './src/components/InputModal';
import { ScientificModal } from './src/components/ScientificModal';
import { evaluateExpression, evaluatePreview } from './src/mathEngine';

export default function App() {
  // Load Fira Code Font
  const [fontsLoaded] = useFonts({
    FiraCode_400Regular,
  });

  // Calculator State
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState('');
  const [isFinalResult, setIsFinalResult] = useState(false);
  const [isScientificModalOpen, setIsScientificModalOpen] = useState(false);
  
  // Modal State
  const [modalType, setModalType] = useState<'nPr' | 'nCr' | 'STAT' | 'none'>('none');

  if (!fontsLoaded) {
    // Keep splash background uniform before fonts load
    return <View style={[styles.loadingContainer, { backgroundColor: THEME.colors.background }]} />;
  }

  // Check if expression or result shows an error state
  const isErrorState = result === 'Error' || expression === 'Error';

  const handleKeyPress = (key: KeyConfig) => {
    // 1. Recover from Error state on any keypress
    if (isErrorState) {
      setExpression('');
      setResult('');
      setIsFinalResult(false);
      if (key.value === 'AC' || key.value === 'DEL') return;
    }

    switch (key.value) {
      case 'AC': {
        setExpression('');
        setResult('');
        setIsFinalResult(false);
        break;
      }
      
      case 'DEL': {
        if (isFinalResult) {
          // Clear everything if deleting after getting a final result
          setExpression('');
          setResult('');
          setIsFinalResult(false);
        } else {
          // Tokenize and pop last token (deletes functions like "sin(" as one unit)
          const tokens = tokenize(expression);
          tokens.pop();
          const newExpr = tokens.join('');
          setExpression(newExpr);
          
          // Re-evaluate live preview
          const hasOperator = /[+\-*/^!²]/.test(newExpr) || /asin|acos|atan|sinh|cosh|tanh|sin|cos|tan|sqrt|ln|log/.test(newExpr);
          const preview = hasOperator ? evaluatePreview(newExpr) : '';
          setResult(preview);
        }
        break;
      }
      
      case '=': {
        if (!expression.trim()) return;
        const finalResult = evaluateExpression(expression);
        setResult(finalResult);
        setIsFinalResult(true);
        break;
      }
      
      case 'nPr':
      case 'nCr':
      case 'STAT': {
        setIsScientificModalOpen(false);
        setModalType(key.value as any);
        break;
      }
      
      default: {
        let newExpr = expression;
        
        if (isFinalResult) {
          // Check if operator was pressed to continue from previous result
          const isOperator = ['+', '-', '*', '/', '^', '!', '²'].indexOf(key.value) !== -1;
          if (isOperator) {
            newExpr = result + key.value;
          } else {
            newExpr = key.value;
          }
          setIsFinalResult(false);
          setResult('');
        } else {
          newExpr += key.value;
        }

        setExpression(newExpr);

        // Update live preview (only show if there is an operator or function in the formula)
        const hasOperator = /[+\-*/^!²]/.test(newExpr) || /asin|acos|atan|sinh|cosh|tanh|sin|cos|tan|sqrt|ln|log/.test(newExpr);
        const preview = hasOperator ? evaluatePreview(newExpr) : '';
        setResult(preview);
        break;
      }
    }
  };

  const handleModalConfirm = (computedValue: string) => {
    setModalType('none');
    
    let newExpr = expression;
    if (isFinalResult) {
      newExpr = computedValue;
      setIsFinalResult(false);
      setResult('');
    } else {
      // If the current expression ends in a value, insert explicit multiplication
      if (expression.length > 0) {
        const lastChar = expression[expression.length - 1];
        if (/\d/.test(lastChar) || lastChar === 'π' || lastChar === 'e' || lastChar === ')') {
          newExpr += '*' + computedValue;
        } else {
          newExpr += computedValue;
        }
      } else {
        newExpr = computedValue;
      }
    }

    setExpression(newExpr);
    
    // Evaluate preview
    const hasOperator = /[+\-*/^!²]/.test(newExpr) || /asin|acos|atan|sinh|cosh|tanh|sin|cos|tan|sqrt|ln|log/.test(newExpr);
    const preview = hasOperator ? evaluatePreview(newExpr) : '';
    setResult(preview);
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: THEME.colors.background }]}>
      {/* Configure StatusBar color to match Volcanic Black background */}
      <StatusBar style="light" />
      
      <View style={styles.container}>
        {/* Display Panel */}
        <Display
          expression={expression}
          result={result}
          isFinalResult={isFinalResult}
        />

        {/* Keypad Grid */}
        <View style={styles.keypadWrapper}>
          <Keypad
            onOpenScientific={() => setIsScientificModalOpen(true)}
            onKeyPress={handleKeyPress}
          />
        </View>
      </View>

      {/* Input Modals for nPr / nCr / STAT calculations */}
      <InputModal
        visible={modalType !== 'none'}
        type={modalType}
        onClose={() => setModalType('none')}
        onConfirm={handleModalConfirm}
      />

      {/* Scientific Keys Modal */}
      <ScientificModal
        visible={isScientificModalOpen}
        onClose={() => setIsScientificModalOpen(false)}
        onKeyPress={handleKeyPress}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  keypadWrapper: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  loadingContainer: {
    flex: 1,
  },
});
