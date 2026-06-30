export interface KeyConfig {
  label: string;
  value: string;
  type: 'digit' | 'operator' | 'special' | 'function' | 'modal' | 'accent';
}

export const BASIC_KEYS: KeyConfig[][] = [
  [
    { label: 'AC', value: 'AC', type: 'special' },
    { label: 'DEL', value: 'DEL', type: 'special' },
    { label: '(', value: '(', type: 'digit' },
    { label: '÷', value: '/', type: 'operator' }
  ],
  [
    { label: '7', value: '7', type: 'digit' },
    { label: '8', value: '8', type: 'digit' },
    { label: '9', value: '9', type: 'digit' },
    { label: '×', value: '*', type: 'operator' }
  ],
  [
    { label: '4', value: '4', type: 'digit' },
    { label: '5', value: '5', type: 'digit' },
    { label: '6', value: '6', type: 'digit' },
    { label: '-', value: '-', type: 'operator' }
  ],
  [
    { label: '1', value: '1', type: 'digit' },
    { label: '2', value: '2', type: 'digit' },
    { label: '3', value: '3', type: 'digit' },
    { label: '+', value: '+', type: 'operator' }
  ],
  [
    { label: ')', value: ')', type: 'digit' },
    { label: '0', value: '0', type: 'digit' },
    { label: '.', value: '.', type: 'digit' },
    { label: '=', value: '=', type: 'accent' }
  ]
];

export const SCIENTIFIC_KEYS: KeyConfig[][] = [
  // Scientific section rows
  [
    { label: 'sin', value: 'sin(', type: 'function' },
    { label: 'cos', value: 'cos(', type: 'function' },
    { label: 'tan', value: 'tan(', type: 'function' },
    { label: 'x^y', value: '^', type: 'operator' }
  ],
  [
    { label: 'sin⁻¹', value: 'asin(', type: 'function' },
    { label: 'cos⁻¹', value: 'acos(', type: 'function' },
    { label: 'tan⁻¹', value: 'atan(', type: 'function' },
    { label: 'x²', value: '²', type: 'operator' }
  ],
  [
    { label: 'sinh', value: 'sinh(', type: 'function' },
    { label: 'cosh', value: 'cosh(', type: 'function' },
    { label: 'tanh', value: 'tanh(', type: 'function' },
    { label: '√', value: 'sqrt(', type: 'function' }
  ],
  [
    { label: 'ln', value: 'ln(', type: 'function' },
    { label: 'log', value: 'log(', type: 'function' },
    { label: 'π', value: 'π', type: 'digit' },
    { label: 'e', value: 'e', type: 'digit' }
  ],
  [
    { label: 'nPr', value: 'nPr', type: 'modal' },
    { label: 'nCr', value: 'nCr', type: 'modal' },
    { label: 'STAT', value: 'STAT', type: 'modal' },
    { label: 'x!', value: '!', type: 'operator' }
  ]
];
