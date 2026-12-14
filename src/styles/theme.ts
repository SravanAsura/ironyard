import { Platform, Dimensions } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const IS_WEB = Platform.OS === 'web';
const IS_MOBILE = Platform.OS === 'ios' || Platform.OS === 'android';

// ============================================
// COLOR SYSTEM - Aurora Command Industrial Dark Theme
// ============================================
export const colors = {
  // Core surfaces (Obsidian dark base)
  bg: '#050505',
  bgElevated: '#121216',
  bgCard: '#0E0E12',
  bgInput: '#18181F',

  // Borders
  border: '#272730',
  borderStrong: '#3F3F4E',
  borderFocus: '#F59E0B',

  // Text
  textPrimary: '#FAFAFA',
  textSecondary: '#A1A1AA',
  textMuted: '#71717A',
  textInverse: '#050505',

  // Brand - Aurora Amber / Caution Yellow
  caution: '#F59E0B',
  cautionHover: '#FBBF24',
  cautionDim: '#D97706',
  cautionBg: 'rgba(245, 158, 11, 0.1)',
  cautionText: '#050505',

  // Vehicle type colors
  jcb: '#F97316',
  excavator: '#F59E0B',
  tractor: '#10B981',
  lorry: '#3B82F6',
  tipper: '#EF4444',
  crane: '#8B5CF6',

  // Status
  success: '#10B981',
  successBg: 'rgba(16, 185, 129, 0.1)',
  warning: '#F59E0B',
  warningBg: 'rgba(245, 158, 11, 0.1)',
  danger: '#EF4444',
  dangerBg: 'rgba(239, 68, 68, 0.1)',
  info: '#3B82F6',
  infoBg: 'rgba(59, 130, 246, 0.1)',

  // Semantic
  online: '#10B981',
  busy: '#F59E0B',
  offline: '#71717A',
  maintenance: '#EF4444',

  // Overlay
  overlay: 'rgba(5, 5, 5, 0.75)',
  overlayStrong: 'rgba(5, 5, 5, 0.9)',

  // Legacy aliases used across screens (NEW + OLD names both work)
  primary: '#F59E0B',
  background: '#050505',
  card: '#0E0E12',
  text: '#FAFAFA',
  mutedForeground: '#71717A',
  primaryForeground: '#050505',
  foreground: '#FAFAFA',
  muted: '#71717A',
  destructive: '#EF4444',
  destructiveForeground: '#FAFAFA',
  successForeground: '#FAFAFA',
  warningForeground: '#050505',
  infoForeground: '#FAFAFA',

  // Extra legacy aliases that components reference
  brand: '#F59E0B',
  surface: '#0E0E12',
  surfaceElevated: '#121216',
  borderSubtle: '#3F3F4E',
  surfaceMuted: '#18181F',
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
  sans: IS_WEB ? "'Manrope', 'Inter', -apple-system, sans-serif" : 'Inter-Regular',
  sansMedium: IS_WEB ? "'Manrope', 'Inter', -apple-system, sans-serif" : 'Inter-Medium',
  sansBold: IS_WEB ? "'Manrope', 'Inter', -apple-system, sans-serif" : 'Inter-Bold',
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
  lg: 14,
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
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.4,
    shadowRadius: 24,
    elevation: 12,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.5,
    shadowRadius: 40,
    elevation: 18,
  },
  caution: {
    shadowColor: '#F59E0B',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 8,
  },
  glow: {
    sm: {
      shadowColor: '#F59E0B',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 4,
    },
    md: {
      shadowColor: '#F59E0B',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.5,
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
    colors: ['#F59E0B', '#FBBF24'],
  },
  secondary: {
    start: { x: 0, y: 0 },
    end: { x: 1, y: 0 },
    colors: ['#3B82F6', '#60A5FA'],
  },
  success: {
    start: { x: 0, y: 0 },
    end: { x: 1, y: 0 },
    colors: ['#10B981', '#34D399'],
  },
  background: {
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
    colors: ['#050505', '#0A0A0F'],
  },
  card: {
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
    colors: ['#0E0E12', '#14141A'],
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
    50: '#FFFBEB',
    100: '#FEF3C7',
    200: '#FDE68A',
    300: '#FCD34D',
    400: '#FBBF24',
    500: '#F59E0B',
    600: '#D97706',
    700: '#B45309',
    800: '#92400E',
    900: '#78350F',
  },
  success: {
    50: '#ECFDF5',
    100: '#D1FAE5',
    200: '#A7F3D0',
    300: '#6EE7B7',
    400: '#34D399',
    500: '#10B981',
    600: '#059669',
    700: '#047857',
    800: '#065F46',
    900: '#064E3B',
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
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.2), 0 1px 2px rgba(0, 0, 0, 0.4)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 2,
  },
  level2: {
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.35)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 4,
  },
  level3: {
    boxShadow: '0 12px 24px rgba(0, 0, 0, 0.45)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 8,
  },
  level4: {
    boxShadow: '0 20px 35px rgba(0, 0, 0, 0.55)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.6,
    shadowRadius: 28,
    elevation: 12,
  },
  level5: {
    boxShadow: '0 25px 50px rgba(0, 0, 0, 0.7)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.7,
    shadowRadius: 40,
    elevation: 16,
  },
  premiumGlow: {
    boxShadow: '0 0 30px rgba(245, 158, 11, 0.35), 0 8px 24px rgba(0, 0, 0, 0.4)',
    shadowColor: '#F59E0B',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 24,
    elevation: 10,
  },
};

export const glass = {
  frosted: {
    backgroundColor: 'rgba(14, 14, 18, 0.7)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
  },
  solid: {
    backgroundColor: 'rgba(14, 14, 18, 0.95)',
    border: '1px solid rgba(39, 39, 48, 0.8)',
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
