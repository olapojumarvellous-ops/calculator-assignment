/**
 * Theme definition based on randomized design selection:
 * Color Scheme: Volcanic Black (3)
 * Key Shape: Rounded Squares (1)
 * Typography: Fira Code (5)
 * Accent Color: Violet (4)
 * Display Style: Full-Width Flush (2)
 */

export const THEME = {
  colors: {
    background: '#110F0F',
    surface: '#251E1E',
    text: '#E8D5D5',
    border: '#3A2E2E',
    accent: '#7C4DFF',
    accentPressed: '#9D73FF',
    textMuted: '#8C7A7A',
    textAccent: '#E8D5D5',
  },
  keyShape: {
    borderRadius: 14,
    gap: 4,
    // Rounded Squares subtle shadow
    shadow: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 2,
      elevation: 2,
    },
  },
  typography: {
    fontFamily: 'FiraCode_400Regular',
  },
  displayStyle: {
    // Full-Width Flush styling parameters
    paddingHorizontal: 16,
    paddingVertical: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#3A2E2E',
    backgroundColor: '#110F0F',
  },
};
