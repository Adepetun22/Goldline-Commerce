export const colors = {
  neutral: {
    50: '#fafafa',
    100: '#f5f5f5',
    200: '#e5e5e5',
    300: '#d4d4d4',
    400: '#a3a3a3',
    500: '#737373',
    600: '#525252',
    700: '#404040',
    800: '#262626',
    900: '#171717',
    950: '#0a0a0a',
  },
  accent: {
    50: '#f0fdfa',
    100: '#ccfbf1',
    200: '#99f6e4',
    300: '#5eead4',
    400: '#2dd4bf',
    500: '#14b8a6',
    600: '#0d9488',
    700: '#0f766e',
    800: '#115e59',
    900: '#134e4a',
  },
  semantic: {
    light: {
      bgPrimary: 'neutral.50',
      bgSecondary: 'neutral.100',
      bgTertiary: 'neutral.200',
      textPrimary: 'neutral.900',
      textSecondary: 'neutral.600',
      textMuted: 'neutral.400',
      borderPrimary: 'neutral.200',
      borderFocus: 'accent.500',
      accentPrimary: 'accent.500',
      accentHover: 'accent.600',
      success: 'oklch(0.55 0.15 145)',
      warning: 'oklch(0.70 0.18 85)',
      error: 'oklch(0.58 0.22 25)',
    },
    dark: {
      bgPrimary: 'neutral.950',
      bgSecondary: 'neutral.900',
      bgTertiary: 'neutral.800',
      textPrimary: 'neutral.50',
      textSecondary: 'neutral.400',
      textMuted: 'neutral.500',
      borderPrimary: 'neutral.800',
      borderFocus: 'accent.400',
      accentPrimary: 'accent.400',
      accentHover: 'accent.300',
      success: 'oklch(0.65 0.15 145)',
      warning: 'oklch(0.75 0.18 85)',
      error: 'oklch(0.65 0.22 25)',
    },
  },
} as const;

export const spacing = {
  0: '0',
  1: '0.25rem',
  2: '0.5rem',
  3: '0.75rem',
  4: '1rem',
  5: '1.25rem',
  6: '1.5rem',
  8: '2rem',
  10: '2.5rem',
  12: '3rem',
  16: '4rem',
  20: '5rem',
  24: '6rem',
  32: '8rem',
} as const;

export const componentSpacing = {
  gapXs: 'spacing.1',
  gapSm: 'spacing.2',
  gapMd: 'spacing.4',
  gapLg: 'spacing.6',
  gapXl: 'spacing.8',
  containerPadding: 'spacing.6',
  containerPaddingLg: 'spacing.8',
} as const;

export const borderRadius = {
  none: '0',
  sm: '0.25rem',
  md: '0.375rem',
  lg: '0.5rem',
  xl: '0.75rem',
  '2xl': '1rem',
  full: '9999px',
} as const;

export const shadows = {
  xs: '0 1px 2px rgba(0,0,0,0.05)',
  sm: '0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06)',
  md: '0 4px 6px rgba(0,0,0,0.1), 0 2px 4px rgba(0,0,0,0.06)',
  lg: '0 10px 15px rgba(0,0,0,0.1), 0 4px 6px rgba(0,0,0,0.05)',
  xl: '0 20px 25px rgba(0,0,0,0.15), 0 10px 10px rgba(0,0,0,0.04)',
  focus: '0 0 0 3px var(--color-border-focus)',
} as const;

export const transitions = {
  fast: '100ms ease',
  base: '150ms ease',
  slow: '200ms ease',
  spring: '300ms cubic-bezier(0.34, 1.56, 0.64, 1)',
} as const;

export const zIndex = {
  base: 0,
  dropdown: 100,
  sticky: 200,
  modal: 300,
  popover: 400,
  toast: 500,
} as const;

export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const;

export const typography = {
  fontSans: "'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  fontMono: "'Geist Mono', ui-monospace, SFMono-Regular, 'SF Mono', Menlo, monospace",
  sizes: {
    displayXl: 'clamp(3rem, 5vw + 1rem, 5rem)',
    displayLg: 'clamp(2.25rem, 4vw + 0.5rem, 3.5rem)',
    displayMd: 'clamp(1.875rem, 3vw + 0.5rem, 2.5rem)',
    displaySm: 'clamp(1.5rem, 2vw + 0.5rem, 2rem)',
    headingXl: 'clamp(1.5rem, 1.5vw + 1rem, 2rem)',
    headingLg: 'clamp(1.25rem, 1vw + 1rem, 1.5rem)',
    headingMd: 'clamp(1.125rem, 0.5vw + 1rem, 1.25rem)',
    headingSm: '1rem',
    bodyLg: '1.125rem',
    bodyMd: '1rem',
    bodySm: '0.875rem',
    bodyXs: '0.8125rem',
    caption: '0.75rem',
    codeSm: '0.8125rem',
    codeMd: '0.875rem',
  },
  lineHeights: {
    tight: 1.05,
    snug: 1.1,
    normal: 1.15,
    relaxed: 1.2,
    loose: 1.25,
    body: 1.6,
    code: 1.6,
  },
  weights: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  letterSpacings: {
    tight: '-0.02em',
    snug: '-0.015em',
    normal: '0',
    wide: '0.02em',
  },
} as const;

export const canvas3D = {
  bg: 'neutral.950',
  fogColor: 'neutral.950',
  characterPrimary: 'accent.500',
  characterSecondary: 'accent.700',
  characterEmissive: 'accent.400',
  groundColor: 'neutral.900',
  gridColor: 'neutral.800',
  selectionOutline: 'accent.300',
} as const;

export type ColorTokens = typeof colors;
export type SpacingTokens = typeof spacing;
export type TypographyTokens = typeof typography;
export type BorderRadiusTokens = typeof borderRadius;
export type ShadowTokens = typeof shadows;
export type TransitionTokens = typeof transitions;
export type ZIndexTokens = typeof zIndex;
export type BreakpointTokens = typeof breakpoints;
export type Canvas3DTokens = typeof canvas3D;