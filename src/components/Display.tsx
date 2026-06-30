import React, { useRef, useEffect } from 'react';
import { StyleSheet, View, ScrollView, Text } from 'react-native';
import { THEME } from '../theme';

interface DisplayProps {
  expression: string;
  result: string;
  isFinalResult: boolean;
}

export const prettifyExpression = (expr: string): string => {
  if (!expr) return '';
  return expr
    .replace(/\*/g, '×')
    .replace(/\//g, '÷')
    .replace(/asin\(/g, 'sin⁻¹(')
    .replace(/acos\(/g, 'cos⁻¹(')
    .replace(/atan\(/g, 'tan⁻¹(')
    .replace(/sqrt\(/g, '√(')
    .replace(/pi/g, 'π');
};

export const Display: React.FC<DisplayProps> = ({
  expression,
  result,
  isFinalResult,
}) => {
  const exprScrollRef = useRef<ScrollView>(null);
  const resultScrollRef = useRef<ScrollView>(null);

  // Auto-scroll to the end when text changes
  useEffect(() => {
    exprScrollRef.current?.scrollToEnd({ animated: true });
  }, [expression]);

  useEffect(() => {
    resultScrollRef.current?.scrollToEnd({ animated: true });
  }, [result]);

  return (
    <View style={styles.container}>
      {/* Expression Area (Top Line) */}
      <View style={styles.expressionContainer}>
        <ScrollView
          ref={exprScrollRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <Text style={styles.expressionText}>
            {prettifyExpression(expression) || '0'}
          </Text>
        </ScrollView>
      </View>

      {/* Result Area (Bottom Line) */}
      <View style={styles.resultContainer}>
        <ScrollView
          ref={resultScrollRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContentRight}
        >
          <Text
            style={[
              styles.resultText,
              { color: isFinalResult ? THEME.colors.text : THEME.colors.textMuted },
            ]}
          >
            {result || (isFinalResult ? '' : '')}
          </Text>
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: THEME.displayStyle.backgroundColor,
    borderBottomWidth: THEME.displayStyle.borderBottomWidth,
    borderBottomColor: THEME.displayStyle.borderBottomColor,
    paddingHorizontal: THEME.displayStyle.paddingHorizontal,
    paddingVertical: THEME.displayStyle.paddingVertical,
    height: 170, // Fixed height for display section
    justifyContent: 'flex-end',
  },
  expressionContainer: {
    height: 40,
    justifyContent: 'center',
    marginBottom: 8,
  },
  resultContainer: {
    height: 60,
    justifyContent: 'center',
  },
  scrollContent: {
    alignItems: 'center',
  },
  scrollContentRight: {
    alignItems: 'center',
    flexGrow: 1,
    justifyContent: 'flex-end',
  },
  expressionText: {
    fontFamily: THEME.typography.fontFamily,
    fontSize: 22, // Should be >= 18px
    color: THEME.colors.textMuted,
  },
  resultText: {
    fontFamily: THEME.typography.fontFamily,
    fontSize: 42, // Should be >= 36px
    fontWeight: 'bold',
    textAlign: 'right',
  },
});
