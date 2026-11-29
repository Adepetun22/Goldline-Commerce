import { colors, spacing, typography, borderRadius, shadows, transitions, zIndex, breakpoints, canvas3D } from './design-tokens';

export const tokens = {
  colors,
  spacing,
  typography,
  borderRadius,
  shadows,
  transitions,
  zIndex,
  breakpoints,
  canvas3D,
} as const;

export type Tokens = typeof tokens;

export function getColor(path: string): string {
  const keys = path.split('.');
  let value: unknown = colors;
  for (const key of keys) {
    if (value && typeof value === 'object' && key in value) {
      value = (value as Record<string, unknown>)[key];
    } else {
      return '';
    }
  }
  return typeof value === 'string' ? value : '';
}

export function getSpacing(key: keyof typeof spacing): string {
  return spacing[key];
}

export function getFontSize(key: keyof typeof typography.sizes): string {
  return typography.sizes[key];
}

export function getShadow(key: keyof typeof shadows): string {
  return shadows[key];
}

export function getTransition(key: keyof typeof transitions): string {
  return transitions[key];
}

export function getZIndex(key: keyof typeof zIndex): number {
  return zIndex[key];
}

export function getBreakpoint(key: keyof typeof breakpoints): string {
  return breakpoints[key];
}

export function getCanvasToken(key: keyof typeof canvas3D): string {
  return canvas3D[key];
}

export const cssVars = {
  color: {
    neutral: Object.fromEntries(
      Object.entries(colors.neutral).map(([k, v]) => [`--color-neutral-${k}`, v])
    ),
    accent: Object.fromEntries(
      Object.entries(colors.accent).map(([k, v]) => [`--color-accent-${k}`, v])
    ),
    semantic: {
      light: Object.fromEntries(
        Object.entries(colors.semantic.light).map(([k, v]) => [`--color-${k}`, v])
      ),
      dark: Object.fromEntries(
        Object.entries(colors.semantic.dark).map(([k, v]) => [`--color-${k}`, v])
      ),
    },
  },
  radius: Object.fromEntries(
    Object.entries(borderRadius).map(([k, v]) => [`--radius-${k}`, v])
  ),
  shadow: Object.fromEntries(
    Object.entries(shadows).map(([k, v]) => [`--shadow-${k}`, v])
  ),
  transition: Object.fromEntries(
    Object.entries(transitions).map(([k, v]) => [`--transition-${k}`, v])
  ),
  zIndex: Object.fromEntries(
    Object.entries(zIndex).map(([k, v]) => [`--z-${k}`, v])
  ),
  canvas: Object.fromEntries(
    Object.entries(canvas3D).map(([k, v]) => [`--canvas-${k}`, v])
  ),
} as const;