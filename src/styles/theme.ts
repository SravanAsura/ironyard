import { Platform, Dimensions } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const IS_WEB = Platform.OS === 'web';
const IS_MOBILE = Platform.OS === 'ios' || Platform.OS === 'android';

// ============================================
// COLOR SYSTEM - Industrial/Construction Palette
// ============================================
export const colors = {
  // Core surfaces
  bg: '#14181c',
  bgElevated: '#1e242b',
  bgCard: '#1a1f24',
  bgInput: '#242a31',

  // Borders
  border: '#353d47',
  borderStrong: '#4a5461',
  borderFocus: '#ffb800',

  // Text
  textPrimary: '#f0f0eb',
  textSecondary: '#b8b4ab',
  textMuted: '#8a867d',
  textInverse: '#14181c',

  // Brand - Caution Yellow
  caution: '#ffb800',
  cautionHover: '#ffcc00',
  cautionDim: '#cc9200',
  cautionBg: 'rgba(255, 184, 0, 0.1)',
  cautionText: '#1a1f24',

  // Vehicle type colors
  jcb: '#ff6b00',
  excavator: '#ffb800',
  tractor: '#2ecc71',
  lorry: '#3498db',
  tipper: '#e74c3c',
  crane: '#9b59b6',

  // Status
  success: '#2ecc71',
  successBg: 'rgba(46, 204, 113, 0.1)',
  warning: '#ffb800',
  warningBg: 'rgba(255, 184, 0, 0.1)',
  danger: '#e74c3c',
  dangerBg: 'rgba(231, 76, 60, 0.1)',
  info: '#3498db',
  infoBg: 'rgba(52, 152, 219, 0.1)',

  // Semantic
  online: '#2ecc71',
  busy: '#ffb800',
  offline: '#8a867d',
  maintenance: '#e74c3c',

  // Overlay
  overlay: 'rgba(0, 0, 0, 0.7)',
  overlayStrong: 'rgba(0, 0, 0, 0.85)',

  // Legacy aliases used across screens
  primary: '#FFB800',
  background: '#14181c',
  card: '#1a1f24',
  text: '#f0f0eb',
  mutedForeground: '#8a867d',
  primaryForeground: '#14181c',
  foreground: '#f0f0eb',
  muted: '#8a867d',
  destructive: '#e74c3c',
  destructiveForeground: '#f0f0eb',
  successForeground: '#f0f0eb',
  warningForeground: '#14181c',
  infoForeground: '#f0f0eb',
};

// ============================================
// SPACING SYSTEM
// ============================================
export const spacing = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  7: 28,
  8: 32,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  page: IS_WEB ? 32 : 16,
  panel: 16,
  card: 12,
} as const;

// ============================================
// TYPOGRAPHY - Monospace-first Industrial Feel
// ============================================
export const fontFamily = {
  mono: IS_WEB ? "'JetBrains Mono', 'Fira Code', monospace" : 'JetBrainsMono-Regular',
  monoMedium: IS_WEB ? "'JetBrains Mono', 'Fira Code', monospace" : 'JetBrainsMono-Medium',
  monoBold: IS_WEB ? "'JetBrains Mono', 'Fira Code', monospace" : 'JetBrainsMono-Bold',
  sans: IS_WEB ? "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" : 'Inter-Regular',
  sansMedium: IS_WEB ? "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" : 'Inter-Medium',
  sansBold: IS_WEB ? "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" : 'Inter-Bold',
};

export const typography = {
  // Scale maps used by ui components
  fontSize: {
    xs: IS_WEB ? 11 : 10,
    sm: IS_WEB ? 13 : 12,
    md: IS_WEB ? 15 : 14,
    lg: IS_WEB ? 16 : 15,
    xl: IS_WEB ? 18 : 16,
    '2xl': IS_WEB ? 20 : 18,
    '3xl': IS_WEB ? 24 : 20,
    '4xl': IS_WEB ? 36 : 28,
  },
  lineHeight: {
    tight: IS_WEB ? 32 : 28,
    snug: IS_WEB ? 26 : 24,
    normal: IS_WEB ? 22 : 20,
    relaxed: 26,
  },
  fontWeight: {
    normal: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
  // Display
  display: {
    fontFamily: fontFamily.monoBold,
    fontSize: IS_WEB ? 36 : 28,
    lineHeight: IS_WEB ? 44 : 36,
    letterSpacing: 1,
    fontWeight: '700' as const,
  },
  // Convenience top-level aliases used across screens
  fontFamily: {
    mono: fontFamily.mono,
    sans: fontFamily.sans,
    monoBold: fontFamily.monoBold,
    monoMedium: fontFamily.monoMedium,
    display: fontFamily.monoBold,
  },
  headline: {
    fontFamily: fontFamily.monoBold,
    fontSize: IS_WEB ? 24 : 20,
    lineHeight: IS_WEB ? 32 : 28,
    letterSpacing: 0.5,
    fontWeight: '700' as const,
  },
  title: {
    fontFamily: fontFamily.monoBold,
    fontSize: IS_WEB ? 18 : 16,
    lineHeight: IS_WEB ? 24 : 22,
    letterSpacing: 0.5,
    fontWeight: '700' as const,
  },

  // Body
  bodyLarge: {
    fontFamily: fontFamily.sans,
    fontSize: IS_WEB ? 16 : 15,
    lineHeight: IS_WEB ? 24 : 22,
    fontWeight: '400' as const,
  },
  body: {
    fontFamily: fontFamily.sans,
    fontSize: IS_WEB ? 15 : 14,
    lineHeight: IS_WEB ? 22 : 20,
    fontWeight: '400' as const,
  },
  bodySmall: {
    fontFamily: fontFamily.sans,
    fontSize: IS_WEB ? 13 : 12,
    lineHeight: IS_WEB ? 18 : 16,
    fontWeight: '400' as const,
  },

  // UI
  label: {
    fontFamily: fontFamily.monoMedium,
    fontSize: IS_WEB ? 11 : 10,
    lineHeight: 14,
    letterSpacing: 1,
    textTransform: 'uppercase' as const,
    fontWeight: '600' as const,
  },
  caption: {
    fontFamily: fontFamily.mono,
    fontSize: IS_WEB ? 11 : 10,
    lineHeight: 14,
    letterSpacing: 0.5,
    fontWeight: '400' as const,
  },
  button: {
    fontFamily: fontFamily.monoBold,
    fontSize: IS_WEB ? 13 : 12,
    lineHeight: 18,
    letterSpacing: 1,
    textTransform: 'uppercase' as const,
    fontWeight: '700' as const,
  },
  code: {
    fontFamily: fontFamily.mono,
    fontSize: IS_WEB ? 12 : 11,
    lineHeight: 16,
    fontWeight: '400' as const,
  },

  // Numbers
  numberLarge: {
    fontFamily: fontFamily.monoBold,
    fontSize: IS_WEB ? 28 : 24,
    lineHeight: 36,
    fontWeight: '700' as const,
    fontVariant: 'tabular-nums' as const,
  },
  numberMedium: {
    fontFamily: fontFamily.monoBold,
    fontSize: IS_WEB ? 20 : 18,
    lineHeight: 26,
    fontWeight: '700' as const,
    fontVariant: 'tabular-nums' as const,
  },
  numberSmall: {
    fontFamily: fontFamily.monoBold,
    fontSize: IS_WEB ? 14 : 13,
    lineHeight: 18,
    fontWeight: '700' as const,
    fontVariant: 'tabular-nums' as const,
  },
};

// ============================================
// BORDER RADIUS
// ============================================
export const radius = {
  none: 0,
  sm: 4,
  md: 6,
  lg: 8,
  xl: 12,
  xxl: 16,
  pill: 999,
  circle: 999,
  full: 999,
};

// ============================================
// SHADOWS / ELEVATION
// ============================================
export const shadows = {
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.3,
    shadowRadius: 32,
    elevation: 12,
  },
  caution: {
    shadowColor: '#ffb800',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 6,
  },
  // Premium glow effects
  glow: {
    sm: {
      shadowColor: colors.primary,
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 4,
    },
    md: {
      shadowColor: colors.primary,
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.5,
      shadowRadius: 16,
      elevation: 8,
    },
  },
};

// ============================================
// GRADIENTS
// ============================================
export const gradients = {
  primary: {
    start: { x: 0, y: 0 },
    end: { x: 1, y: 0 },
    colors: [colors.primary, colors.cautionHover],
  },
  secondary: {
    start: { x: 0, y: 0 },
    end: { x: 1, y: 0 },
    colors: [colors.info, colors.infoForeground],
  },
  success: {
    start: { x: 0, y: 0 },
    end: { x: 1, y: 0 },
    colors: [colors.success, '#10b981'],
  },
  background: {
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
    colors: ['#14181c', '#0a0a0a'],
  },
  card: {
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
    colors: ['#1a1f24', '#161b21'],
  },
};

// ============================================
// MOTION TIMING FUNCTIONS
// ============================================
export const easing = {
  ease: 'cubic-bezier(0.4, 0, 0.2, 1)',
  easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
  easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
  easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  bounce: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  elastic: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
};

// ============================================
// COLOR SHADES & TINTS
// ============================================
export const tints = {
  primary: {
    50: '#fff9e6',
    100: '#fff2cc',
    200: '#ffe599',
    300: '#ffd866',
    400: '#ffcc33',
    500: '#ffb800',
    600: '#e6a600',
    700: '#cc8e00',
    800: '#b37600',
    900: '#995e00',
  },
  success: {
    50: '#f0fdf4',
    100: '#dcfce7',
    200: '#bbf7d0',
    300: '#86efac',
    400: '#22c55e',
    500: '#2ecc71',
    600: '#22c55e',
    700: '#16a34a',
    800: '#15803d',
    900: '#166534',
  },
  danger: {
    50: '#fef2f2',
    100: '#fee2e2',
    200: '#fecaca',
    300: '#fca5a5',
    400: '#f87171',
    500: '#e74c3c',
    600: '#dc2626',
    700: '#b91c1c',
    800: '#991b1b',
    900: '#7f1d1d',
  },
};

// ============================================
// INTERACTIONS
// ============================================
export const interactions = {
  hover: {
    scale: 1.02,
    opacity: 0.95,
  },
  active: {
    scale: 0.98,
    opacity: 0.9,
  },
  focus: {
    scale: 1.01,
    ringWidth: 2,
  },
};

// ============================================
// ANIMATION / TRANSITION
// ============================================
export const animation = {
  fast: 150,
  normal: 250,
  slow: 350,
  spring: {
    damping: 15,
    stiffness: 150,
    mass: 1,
  },
};

// ============================================
// LAYOUT HELPERS
// ============================================
export const layout = {
  screenWidth: SCREEN_WIDTH,
  screenHeight: SCREEN_HEIGHT,
  isWeb: IS_WEB,
  isMobile: IS_MOBILE,
  maxContentWidth: IS_WEB ? 1200 : SCREEN_WIDTH,
  headerHeight: IS_WEB ? 64 : 56,
  tabBarHeight: IS_WEB ? 72 : 84,
  safeTop: IS_WEB ? 0 : undefined,
  safeBottom: IS_WEB ? 0 : undefined,

  // Grid
  gridGap: IS_WEB ? 24 : 12,
  cardGap: 12,

  // Breakpoints
  breakpoints: {
    sm: 480,
    md: 768,
    lg: 1024,
    xl: 1280,
  },
};

// ============================================
// PREMIUM DESIGN TOKENS
// ============================================

// Advanced elevation levels
export const elevation = {
  level0: {
    boxShadow: 'none',
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  level1: {
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 2,
  },
  level2: {
    boxShadow: '0 3px 6px rgba(0, 0, 0, 0.16), 0 3px 6px rgba(0, 0, 0, 0.23)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.23,
    shadowRadius: 6,
    elevation: 4,
  },
  level3: {
    boxShadow: '0 10px 20px rgba(0, 0, 0, 0.19), 0 6px 6px rgba(0, 0, 0, 0.23)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.23,
    shadowRadius: 16,
    elevation: 8,
  },
  level4: {
    boxShadow: '0 15px 25px rgba(0, 0, 0, 0.24), 0 10px 10px rgba(0, 0, 0, 0.16)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.16,
    shadowRadius: 25,
    elevation: 12,
  },
  level5: {
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.3,
    shadowRadius: 40,
    elevation: 16,
  },
  premiumGlow: {
    boxShadow: '0 0 24px rgba(255, 184, 0, 0.4), 0 8px 16px rgba(0, 0, 0, 0.1)',
    shadowColor: '#ffb800',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 24,
    elevation: 8,
  },
};

// Glass morphism effects
export const glass = {
  frosted: {
    backgroundColor: 'rgba(26, 31, 36, 0.45)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
  },
  solid: {
    backgroundColor: 'rgba(26, 31, 36, 0.95)',
    border: '1px solid rgba(53, 61, 71, 0.6)',
  },
};

// Border styles
export const borders = {
  divider: {
    borderWidth: 1,
    borderColor: colors.border,
  },
  focus: {
    borderWidth: 2,
    borderColor: colors.borderFocus,
  },
  subtle: {
    borderWidth: 1,
    borderColor: colors.borderStrong,
  },
};

// Opacity levels
export const opacity = {
  disabled: 0.5,
  pressed: 0.85,
  hover: 0.95,
  focus: 0.98,
  overlay: 0.7,
  strongOverlay: 0.85,
};

// Z-index scale for complex UIs
export const zIndicators = {
  none: 0,
  dropdown: 100,
  sticky: 200,
  modal: 1000,
  toast: 1100,
  tooltip: 1200,
  overlay: 999,
};

// Animation variants
export const animVariants = {
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  },
  slideUp: {
    initial: { opacity: 0, translateY: 20 },
    animate: { opacity: 1, translateY: 0 },
    exit: { opacity: 0, translateY: -20 },
  },
  scaleUp: {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.95 },
  },
  rotateIn: {
    initial: { opacity: 0, rotate: '-180deg' },
    animate: { opacity: 1, rotate: '0deg' },
  },
};

// Duration presets
export const duration = {
  instant: 0,
  veryFast: 100,
  fast: 150,
  normal: 250,
  slow: 350,
  verySlow: 500,
};

// ============================================
// Z-INDEX SCALE
// ============================================
export const zIndex = {
  base: 0,
  dropdown: 100,
  sticky: 200,
  modal: 1000,
  toast: 1100,
  tooltip: 1200,
};

// ============================================
// THEME OBJECT
// ============================================
export const theme = {
  colors,
  spacing,
  typography,
  fontFamily,
  radius,
  shadows,
  animation,
  layout,
  zIndex,
  gradients,
  easing,
  tints,
  interactions,
  elevation,
  glass,
  borders,
  opacity,
  zIndicators,
  animVariants,
  duration,
};

export type Theme = typeof theme;
export default theme;