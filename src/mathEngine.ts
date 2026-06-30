/**
 * Pure TypeScript Mathematical Engine for Mobile Scientific Calculator.
 * No external imports. Matches JavaScript's native Math object only.
 */

// Define precedences for Shunting-Yard
const PRECEDENCE: Record<string, number> = {
  '+': 1,
  '-': 1,
  '*': 2,
  '/': 2,
  'u-': 3, // unary minus
  '^': 4,
};

const ASSOCIATIVITY: Record<string, 'L' | 'R'> = {
  '+': 'L',
  '-': 'L',
  '*': 'L',
  '/': 'L',
  'u-': 'R',
  '^': 'R',
};

/**
 * Standard factorial calculation.
 * Returns "Error" conditions by throwing descriptive errors.
 */
export function factorial(n: number): number {
  if (n < 0 || !Number.isInteger(n)) {
    throw new Error("Factorial of negative or non-integer is undefined");
  }
  if (n > 170) return Infinity; // Limit for standard JS 64-bit float
  let res = 1;
  for (let i = 2; i <= n; i++) {
    res *= i;
  }
  return res;
}

/**
 * Permutations: nPr = n! / (n - r)!
 */
export function permutations(n: number, r: number): number {
  if (n < 0 || r < 0 || !Number.isInteger(n) || !Number.isInteger(r) || r > n) {
    throw new Error("Invalid permutation inputs");
  }
  return factorial(n) / factorial(n - r);
}

/**
 * Combinations: nCr = n! / (r! * (n - r)!)
 */
export function combinations(n: number, r: number): number {
  if (n < 0 || r < 0 || !Number.isInteger(n) || !Number.isInteger(r) || r > n) {
    throw new Error("Invalid combination inputs");
  }
  return factorial(n) / (factorial(r) * factorial(n - r));
}

/**
 * Statistics: Calculates mean, variance, and standard deviation (population basis).
 */
export function computeStats(numbers: number[]): { mean: number; variance: number; stdDev: number } {
  if (numbers.length === 0) {
    throw new Error("Empty statistics input");
  }
  const mean = numbers.reduce((a, b) => a + b, 0) / numbers.length;
  const variance = numbers.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / numbers.length;
  const stdDev = Math.sqrt(variance);
  return { mean, variance, stdDev };
}

/**
 * Tokenizes the expression string.
 */
export function tokenize(expr: string): string[] {
  const tokens: string[] = [];
  let i = 0;
  
  const functionNames = [
    'asin(', 'acos(', 'atan(', 'sinh(', 'cosh(', 'tanh(',
    'sin(', 'cos(', 'tan(', 'sqrt(', 'ln(', 'log('
  ];
  
  while (i < expr.length) {
    const char = expr[i];
    
    // Skip whitespace
    if (/\s/.test(char)) {
      i++;
      continue;
    }
    
    // Check for functions
    let matchedFunc = false;
    for (const func of functionNames) {
      if (expr.startsWith(func, i)) {
        tokens.push(func);
        i += func.length;
        matchedFunc = true;
        break;
      }
    }
    if (matchedFunc) continue;
    
    // Check for constants
    if (char === 'π' || char === 'e') {
      tokens.push(char);
      i++;
      continue;
    }
    
    // Check for numbers (including decimals and scientific notation)
    const numRegex = /^\d+(\.\d+)?([eE][+-]?\d+)?/;
    const numMatch = expr.substring(i).match(numRegex);
    if (numMatch) {
      const numStr = numMatch[0];
      tokens.push(numStr);
      i += numStr.length;
      continue;
    }
    
    // Check for operators, brackets, and postfix symbols
    if ('+-*/^!()²'.indexOf(char) !== -1) {
      tokens.push(char);
      i++;
      continue;
    }
    
    // Push unrecognized single characters so parser fails gracefully
    tokens.push(char);
    i++;
  }
  
  return tokens;
}

/**
 * Helper to identify values for implicit multiplication.
 */
function isValue(token: string): boolean {
  if (!token) return false;
  if (/^\d/.test(token)) return true; // number
  if (token === 'π' || token === 'e') return true;
  if (token === ')') return true;
  if (token === '!' || token === '²') return true;
  return false;
}

/**
 * Helper to identify starts of terms for implicit multiplication.
 */
function isStartOfTerm(token: string): boolean {
  if (!token) return false;
  if (/^\d/.test(token)) return true; // number
  if (token === 'π' || token === 'e') return true;
  if (token === '(') return true;
  if (token.endsWith('(')) return true; // functions
  return false;
}

/**
 * Inserts explicit multiplication operators where implicit multiplication occurs.
 * E.g., "2π" -> "2 * π", "2(3)" -> "2 * (3)", "(2)(3)" -> "(2) * (3)"
 */
export function insertImplicitMultiplication(tokens: string[]): string[] {
  const result: string[] = [];
  for (let i = 0; i < tokens.length; i++) {
    const current = tokens[i];
    result.push(current);
    if (i < tokens.length - 1) {
      const next = tokens[i + 1];
      if (isValue(current) && isStartOfTerm(next)) {
        result.push('*');
      }
    }
  }
  return result;
}

/**
 * Converts unary minus operator to special token 'u-' to avoid ambiguity.
 */
export function preprocessTokens(tokens: string[]): string[] {
  const result: string[] = [];
  const operators = ['+', '-', '*', '/', '^', 'u-'];
  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    if (token === '-') {
      const prev = i > 0 ? tokens[i - 1] : null;
      // If minus is at the start, or preceded by an operator, left bracket, or function call
      if (prev === null || prev === '(' || (prev !== null && operators.indexOf(prev) !== -1) || (prev !== null && prev.endsWith('('))) {
        result.push('u-');
        continue;
      }
    }
    result.push(token);
  }
  return result;
}

/**
 * Converts infix tokens to RPN using Shunting-Yard.
 */
export function shuntingYard(tokens: string[]): string[] {
  const outputQueue: string[] = [];
  const operatorStack: string[] = [];
  
  for (const token of tokens) {
    if (/^\d/.test(token) || token === 'π' || token === 'e' || token === '!' || token === '²') {
      // Numbers, constants, and postfix operators go directly to the output queue
      outputQueue.push(token);
    } else if (token.endsWith('(') || token === '(') {
      // Left bracket or function starts
      operatorStack.push(token);
    } else if (token === ')') {
      // Right bracket
      let foundParenthesis = false;
      while (operatorStack.length > 0) {
        const top = operatorStack[operatorStack.length - 1];
        if (top === '(' || top.endsWith('(')) {
          foundParenthesis = true;
          break;
        }
        outputQueue.push(operatorStack.pop()!);
      }
      if (!foundParenthesis) {
        throw new Error("Mismatched brackets");
      }
      const top = operatorStack.pop()!;
      if (top.endsWith('(') && top !== '(') {
        // Pop function token onto output queue
        outputQueue.push(top);
      }
    } else if (PRECEDENCE[token] !== undefined) {
      // Operator handling
      const p1 = PRECEDENCE[token];
      const assoc1 = ASSOCIATIVITY[token];
      while (operatorStack.length > 0) {
        const top = operatorStack[operatorStack.length - 1];
        if (top === '(' || top.endsWith('(')) {
          break;
        }
        const p2 = PRECEDENCE[top];
        if (p2 === undefined) break;
        
        if ((assoc1 === 'L' && p1 <= p2) || (assoc1 === 'R' && p1 < p2)) {
          outputQueue.push(operatorStack.pop()!);
        } else {
          break;
        }
      }
      operatorStack.push(token);
    } else {
      throw new Error(`Unknown token: ${token}`);
    }
  }
  
  while (operatorStack.length > 0) {
    const top = operatorStack.pop()!;
    if (top === '(' || top.endsWith('(')) {
      throw new Error("Mismatched brackets");
    }
    outputQueue.push(top);
  }
  
  return outputQueue;
}

/**
 * Evaluates RPN representation of expression.
 */
export function evaluateRPN(rpn: string[]): number {
  const stack: number[] = [];
  
  for (const token of rpn) {
    if (/^\d/.test(token)) {
      stack.push(parseFloat(token));
    } else if (token === 'π') {
      stack.push(Math.PI);
    } else if (token === 'e') {
      stack.push(Math.E);
    } else if (token === '!') {
      if (stack.length < 1) throw new Error("Malformed expression");
      const val = stack.pop()!;
      stack.push(factorial(val));
    } else if (token === '²') {
      if (stack.length < 1) throw new Error("Malformed expression");
      const val = stack.pop()!;
      stack.push(val * val);
    } else if (token === 'u-') {
      if (stack.length < 1) throw new Error("Malformed expression");
      const val = stack.pop()!;
      stack.push(-val);
    } else if (token.endsWith('(')) {
      if (stack.length < 1) throw new Error("Malformed expression");
      const val = stack.pop()!;
      let result = 0;
      
      switch (token) {
        case 'sin(':
          result = Math.sin(val * Math.PI / 180);
          break;
        case 'cos(':
          // Check for cos(90) = 0 exactly (handles floating point noise)
          result = Math.abs(val % 360) === 90 || Math.abs(val % 360) === 270 
            ? 0 
            : Math.cos(val * Math.PI / 180);
          break;
        case 'tan(':
          if (Math.abs(val % 180) === 90) throw new Error("Tangent undefined");
          result = Math.tan(val * Math.PI / 180);
          break;
        case 'asin(':
          if (val < -1 || val > 1) throw new Error("Arc-sine domain error");
          result = Math.asin(val) * 180 / Math.PI;
          break;
        case 'acos(':
          if (val < -1 || val > 1) throw new Error("Arc-cosine domain error");
          result = Math.acos(val) * 180 / Math.PI;
          break;
        case 'atan(':
          result = Math.atan(val) * 180 / Math.PI;
          break;
        case 'sinh(':
          result = Math.sinh(val);
          break;
        case 'cosh(':
          result = Math.cosh(val);
          break;
        case 'tanh(':
          result = Math.tanh(val);
          break;
        case 'sqrt(':
          if (val < 0) throw new Error("Sqrt of negative undefined");
          result = Math.sqrt(val);
          break;
        case 'ln(':
          if (val <= 0) throw new Error("Logarithm domain error");
          result = Math.log(val);
          break;
        case 'log(':
          if (val <= 0) throw new Error("Logarithm domain error");
          result = Math.log10(val);
          break;
        default:
          throw new Error(`Unhandled function: ${token}`);
      }
      stack.push(result);
    } else {
      // Binary operators
      if (stack.length < 2) throw new Error("Malformed expression");
      const b = stack.pop()!;
      const a = stack.pop()!;
      let result = 0;
      
      switch (token) {
        case '+':
          result = a + b;
          break;
        case '-':
          result = a - b;
          break;
        case '*':
          result = a * b;
          break;
        case '/':
          if (b === 0) throw new Error("Division by zero");
          result = a / b;
          break;
        case '^':
          result = Math.pow(a, b);
          break;
        default:
          throw new Error(`Unhandled operator: ${token}`);
      }
      stack.push(result);
    }
  }
  
  if (stack.length !== 1) {
    throw new Error("Malformed expression");
  }
  
  return stack[0];
}

/**
 * Rounds float results to 10 significant figures to eliminate floating point noise.
 */
export function cleanFloat(num: number): number {
  if (!isFinite(num)) return num;
  return parseFloat(num.toPrecision(10));
}

/**
 * Main evaluation pipeline. Returns formatted result or "Error".
 */
export function evaluateExpression(expr: string): string {
  try {
    const trimmed = expr.trim();
    if (!trimmed) return "0";
    
    let tokens = tokenize(trimmed);
    tokens = insertImplicitMultiplication(tokens);
    tokens = preprocessTokens(tokens);
    const rpn = shuntingYard(tokens);
    const rawResult = evaluateRPN(rpn);
    const rounded = cleanFloat(rawResult);
    
    if (isNaN(rounded) || !isFinite(rounded)) {
      return "Error";
    }
    
    return rounded.toString();
  } catch (error) {
    return "Error";
  }
}

/**
 * Live preview pipeline. Returns preview result or empty string.
 */
export function evaluatePreview(expr: string): string {
  try {
    const trimmed = expr.trim();
    if (!trimmed) return "";
    
    // Auto-close open parentheses for live preview
    let parsedExpr = trimmed;
    let openParens = 0;
    for (const char of trimmed) {
      if (char === '(') openParens++;
      if (char === ')') openParens--;
    }
    while (openParens > 0) {
      parsedExpr += ')';
      openParens--;
    }
    
    let tokens = tokenize(parsedExpr);
    tokens = insertImplicitMultiplication(tokens);
    tokens = preprocessTokens(tokens);
    const rpn = shuntingYard(tokens);
    const rawResult = evaluateRPN(rpn);
    const rounded = cleanFloat(rawResult);
    
    if (isNaN(rounded) || !isFinite(rounded)) {
      return "";
    }
    
    return rounded.toString();
  } catch (error) {
    return "";
  }
}
