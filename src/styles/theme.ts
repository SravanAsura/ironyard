import { Platform, Dimensions } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const IS_WEB = Platform.OS === 'web';
const IS_MOBILE = Platform.OS === 'ios' || Platform.OS === 'android';

// ============================================
// COLOR SYSTEM - Warm Fleet (terracotta + olive on cream)
// ============================================
export const colors = {
  // Core surfaces (warm cream base)
  bg: '#FDF8F3',
  bgElevated: '#FFFEFB',
  bgCard: '#FFFEFB',
  bgInput: '#F7F1EA',

  // Borders
  border: '#E8DFD6',
  borderStrong: '#D4C4B0',
  borderFocus: '#C65D3A',

  // Text
  textPrimary: '#2D2623',
  textSecondary: '#8B7D72',
  textMuted: '#A89A8D',
  textInverse: '#FDF8F3',

  // Brand - Terracotta
  caution: '#C65D3A',
  cautionHover: '#E07A5A',
  cautionDim: '#A84D2E',
  cautionBg: 'rgba(198, 93, 58, 0.1)',
  cautionText: '#FDF8F3',

  // Vehicle type colors
  jcb: '#C65D3A',
  excavator: '#6B7B3F',
  tractor: '#6B7B3F',
  lorry: '#5B7A8C',
  tipper: '#B5482F',
  crane: '#8A6D9C',

  // Status
  success: '#6B7B3F',
  successBg: 'rgba(107, 123, 63, 0.12)',
  warning: '#D97706',
  warningBg: 'rgba(217, 119, 6, 0.1)',
  danger: '#DC2626',
  dangerBg: 'rgba(220, 38, 38, 0.08)',
  info: '#5B7A8C',
  infoBg: 'rgba(91, 122, 140, 0.1)',

  // Semantic
  online: '#6B7B3F',
  busy: '#C65D3A',
  offline: '#8B7D72',
  maintenance: '#DC2626',

  // Overlay
  overlay: 'rgba(45, 38, 35, 0.5)',
  overlayStrong: 'rgba(45, 38, 35, 0.75)',

  // Legacy aliases used across screens (NEW + OLD names both work)
  primary: '#C65D3A',
  background: '#FDF8F3',
  card: '#FFFEFB',
  text: '#2D2623',
  mutedForeground: '#8B7D72',
  primaryForeground: '#FDF8F3',
  foreground: '#2D2623',
  muted: '#8B7D72',
  destructive: '#DC2626',
  destructiveForeground: '#FDF8F3',
  successForeground: '#FDF8F3',
  warningForeground: '#FDF8F3',
  infoForeground: '#FDF8F3',

  // Extra legacy aliases that components reference
  brand: '#C65D3A',
  surface: '#FFFEFB',
  surfaceElevated: '#FFFEFB',
  borderSubtle: '#D4C4B0',
  surfaceMuted: '#F7F1EA',
};

// ============================================
// SPACING SYSTEM (Tailwind-aligned)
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
  10: 40,
  12: 48,
  16: 64,
  20: 80,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  page: IS_WEB ? 32 : 16,
  panel: 16,
  card: 16,
} as const;

// ============================================
// TYPOGRAPHY - Clean Sans & Tabular Mono
// ============================================
export const fontFamily = {
  mono: IS_WEB ? "'JetBrains Mono', monospace" : 'JetBrainsMono-Regular',
  monoMedium: IS_WEB ? "'JetBrains Mono', monospace" : 'JetBrainsMono-Medium',
  monoBold: IS_WEB ? "'JetBrains Mono', monospace" : 'JetBrainsMono-Bold',
  sans: IS_WEB ? "'Plus Jakarta Sans', 'DM Sans', -apple-system, sans-serif" : 'Inter-Regular',
  sansMedium: IS_WEB ? "'Plus Jakarta Sans', 'DM Sans', -apple-system, sans-serif" : 'Inter-Medium',
  sansBold: IS_WEB ? "'Plus Jakarta Sans', 'DM Sans', -apple-system, sans-serif" : 'Inter-Bold',
};

export const typography = {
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
  display: {
    fontFamily: fontFamily.sansBold,
    fontSize: IS_WEB ? 38 : 30,
    lineHeight: IS_WEB ? 46 : 38,
    letterSpacing: -0.5,
    fontWeight: '700' as const,
  },
  fontFamily: {
    mono: fontFamily.mono,
    sans: fontFamily.sans,
    monoBold: fontFamily.monoBold,
    monoMedium: fontFamily.monoMedium,
    display: fontFamily.sansBold,
  },
  headline: {
    fontFamily: fontFamily.sansBold,
    fontSize: IS_WEB ? 26 : 22,
    lineHeight: IS_WEB ? 34 : 28,
    letterSpacing: -0.3,
    fontWeight: '700' as const,
  },
  title: {
    fontFamily: fontFamily.sansBold,
    fontSize: IS_WEB ? 18 : 16,
    lineHeight: IS_WEB ? 24 : 22,
    letterSpacing: 0,
    fontWeight: '600' as const,
  },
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
  label: {
    fontFamily: fontFamily.monoMedium,
    fontSize: IS_WEB ? 11 : 10,
    lineHeight: 14,
    letterSpacing: 0.5,
    textTransform: 'uppercase' as const,
    fontWeight: '600' as const,
  },
  caption: {
    fontFamily: fontFamily.mono,
    fontSize: IS_WEB ? 11 : 10,
    lineHeight: 14,
    letterSpacing: 0.2,
    fontWeight: '400' as const,
  },
  button: {
    fontFamily: fontFamily.sansBold,
    fontSize: IS_WEB ? 14 : 13,
    lineHeight: 20,
    letterSpacing: 0.3,
    fontWeight: '700' as const,
  },
  code: {
    fontFamily: fontFamily.mono,
    fontSize: IS_WEB ? 12 : 11,
    lineHeight: 16,
    fontWeight: '400' as const,
  },
  numberLarge: {
    fontFamily: fontFamily.monoBold,
    fontSize: IS_WEB ? 30 : 26,
    lineHeight: 38,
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
  sm: 6,
  md: 10,
  lg: 16,
  xl: 18,
  xxl: 24,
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
    shadowColor: '#2D2623',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: '#2D2623',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },
  lg: {
    shadowColor: '#2D2623',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.14,
    shadowRadius: 24,
    elevation: 12,
  },
  xl: {
    shadowColor: '#2D2623',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.18,
    shadowRadius: 40,
    elevation: 18,
  },
  caution: {
    shadowColor: '#C65D3A',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
  },
  glow: {
    sm: {
      shadowColor: '#C65D3A',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.2,
      shadowRadius: 8,
      elevation: 4,
    },
    md: {
      shadowColor: '#C65D3A',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.3,
      shadowRadius: 20,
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
    colors: ['#C65D3A', '#E87A50'],
  },
  secondary: {
    start: { x: 0, y: 0 },
    end: { x: 1, y: 0 },
    colors: ['#6B7B3F', '#8A9C55'],
  },
  success: {
    start: { x: 0, y: 0 },
    end: { x: 1, y: 0 },
    colors: ['#6B7B3F', '#8A9C55'],
  },
  background: {
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
    colors: ['#FDF8F3', '#F7F1EA'],
  },
  card: {
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
    colors: ['#FFFEFB', '#FDF8F3'],
  },
};

// ============================================
// MOTION TIMING FUNCTIONS
// ============================================
export const easing = {
  ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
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
    50: '#FCEFE6',
    100: '#F8E0D2',
    200: '#F1C4AC',
    300: '#E9A885',
    400: '#E87A50',
    500: '#C65D3A',
    600: '#A84D2E',
    700: '#8A3D24',
    800: '#6D2F1B',
    900: '#502213',
  },
  success: {
    50: '#F0F4E8',
    100: '#E2EAD2',
    200: '#C5D6A9',
    300: '#A3B86B',
    400: '#8A9C55',
    500: '#6B7B3F',
    600: '#57642F',
    700: '#454F24',
    800: '#343C1B',
    900: '#232912',
  },
  danger: {
    50: '#FEF2F2',
    100: '#FEE2E2',
    200: '#FECACA',
    300: '#FCA5A5',
    400: '#F87171',
    500: '#EF4444',
    600: '#DC2626',
    700: '#B91C1C',
    800: '#991B1B',
    900: '#7F1D1D',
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

  gridGap: IS_WEB ? 24 : 12,
  cardGap: 16,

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
    boxShadow: '0 1px 3px rgba(45, 38, 35, 0.06), 0 1px 2px rgba(45, 38, 35, 0.08)',
    shadowColor: '#2D2623',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
  },
  level2: {
    boxShadow: '0 4px 12px rgba(45, 38, 35, 0.08)',
    shadowColor: '#2D2623',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  level3: {
    boxShadow: '0 12px 24px rgba(45, 38, 35, 0.12)',
    shadowColor: '#2D2623',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 8,
  },
  level4: {
    boxShadow: '0 20px 35px rgba(45, 38, 35, 0.16)',
    shadowColor: '#2D2623',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.16,
    shadowRadius: 28,
    elevation: 12,
  },
  level5: {
    boxShadow: '0 25px 50px rgba(45, 38, 35, 0.2)',
    shadowColor: '#2D2623',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.2,
    shadowRadius: 40,
    elevation: 16,
  },
  premiumGlow: {
    boxShadow: '0 0 30px rgba(198, 93, 58, 0.25), 0 8px 24px rgba(45, 38, 35, 0.08)',
    shadowColor: '#C65D3A',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 24,
    elevation: 10,
  },
};

export const glass = {
  frosted: {
    backgroundColor: 'rgba(255, 254, 251, 0.8)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    border: '1px solid rgba(232, 223, 214, 0.8)',
  },
  solid: {
    backgroundColor: 'rgba(255, 254, 251, 0.95)',
    border: '1px solid rgba(212, 196, 176, 0.8)',
  },
};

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

export const opacity = {
  disabled: 0.5,
  pressed: 0.85,
  hover: 0.95,
  focus: 0.98,
  overlay: 0.75,
  strongOverlay: 0.9,
};

export const zIndicators = {
  none: 0,
  dropdown: 100,
  sticky: 200,
  modal: 1000,
  toast: 1100,
  tooltip: 1200,
  overlay: 999,
};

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
};

export const duration = {
  instant: 0,
  veryFast: 100,
  fast: 150,
  normal: 250,
  slow: 350,
  verySlow: 500,
};

export const zIndex = {
  base: 0,
  dropdown: 100,
  sticky: 200,
  modal: 1000,
  toast: 1100,
  tooltip: 1200,
};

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
