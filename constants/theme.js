// Design System & Theme for Workout App
// Dark theme inspired by modern fitness apps

export const Colors = {
    // Primary palette - Blue accent
    primary: '#4A90D9',       // Bright blue
    primaryDark: '#3B7AC4',   // Darker blue
    primaryLight: '#6BA5E7',  // Light blue

    // Accent colors
    accent: '#5BA4E8',        // Blue accent
    accentPink: '#FF7B9C',    // Vibrant pink
    accentPeach: '#FFB185',   // Soft peach
    accentYellow: '#FFD93D',  // Golden yellow
    accentBlue: '#60A5FA',    // Soft blue

    // Background colors - Dark theme
    background: '#0F172A',    // Dark navy
    backgroundSecondary: '#1E293B',
    backgroundTertiary: '#334155',
    card: '#1E293B',

    // Text colors
    text: '#F8FAFC',          // White
    textSecondary: '#94A3B8',
    textMuted: '#64748B',
    textLight: '#FFFFFF',

    // Status colors
    success: '#34D399',
    warning: '#FBBF24',
    error: '#F87171',
    info: '#60A5FA',

    // Intensity colors
    beginner: '#34D399',
    light: '#A8E6CF',
    intermediate: '#FFD93D',
    advanced: '#FF9671',
    intense: '#FF6B6B',
    rest: '#60A5FA',

    // Gradients (as arrays for LinearGradient)
    gradientPrimary: ['#4A90D9', '#3B7AC4'],
    gradientSuccess: ['#34D399', '#10B981'],
    gradientClean: ['#1E293B', '#0F172A'],
    gradientMint: ['#1E293B', '#334155'],
};

export const Spacing = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
};

export const BorderRadius = {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    xxl: 32,
    full: 9999,
};

export const FontSizes = {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 22,
    xxl: 28,
    xxxl: 36,
    huge: 48,
};

export const FontWeights = {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
};

export const Shadows = {
    sm: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 2,
    },
    md: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 12,
        elevation: 4,
    },
    lg: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.5,
        shadowRadius: 24,
        elevation: 8,
    },
    card: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 16,
        elevation: 6,
    },
};
