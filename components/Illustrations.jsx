// Beautiful SVG Workout Illustrations - Light Mint Theme
import React from 'react';
import Svg, {
    Path, Circle, Rect, Ellipse, G, Defs,
    LinearGradient, Stop, RadialGradient, Text as SvgText
} from 'react-native-svg';
import { Colors } from '../constants/theme';

// Workout Woman Illustration - Jumping Rope style person
export const WorkoutHeroIllustration = ({ size = 200 }) => (
    <Svg width={size} height={size} viewBox="0 0 200 200">
        <Defs>
            <LinearGradient id="skinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <Stop offset="0%" stopColor="#FFE4D4" />
                <Stop offset="100%" stopColor="#FFD4C4" />
            </LinearGradient>
            <LinearGradient id="hairGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <Stop offset="0%" stopColor="#4A3628" />
                <Stop offset="100%" stopColor="#2E1F14" />
            </LinearGradient>
            <LinearGradient id="topGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <Stop offset="0%" stopColor={Colors.primaryLight} />
                <Stop offset="100%" stopColor={Colors.primary} />
            </LinearGradient>
            <LinearGradient id="pantsGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <Stop offset="0%" stopColor="#E8D4F0" />
                <Stop offset="100%" stopColor="#D4B8E8" />
            </LinearGradient>
        </Defs>

        {/* Background circle */}
        <Circle cx="100" cy="100" r="90" fill={Colors.backgroundTertiary} />

        {/* Hair */}
        <Ellipse cx="100" cy="45" rx="28" ry="20" fill="url(#hairGrad)" />
        <Path d="M72 45 Q65 60, 70 80" stroke="url(#hairGrad)" strokeWidth="8" fill="none" />
        <Path d="M128 45 Q135 60, 130 80" stroke="url(#hairGrad)" strokeWidth="8" fill="none" />

        {/* Face */}
        <Circle cx="100" cy="55" r="22" fill="url(#skinGrad)" />

        {/* Eyes and smile */}
        <Circle cx="93" cy="53" r="2" fill="#4A3628" />
        <Circle cx="107" cy="53" r="2" fill="#4A3628" />
        <Path d="M95 62 Q100 66, 105 62" stroke="#D4A88A" strokeWidth="2" fill="none" />

        {/* Sports top */}
        <Rect x="80" y="78" width="40" height="30" rx="8" fill="url(#topGrad)" />

        {/* Arms */}
        <Path d="M78 85 L55 70 L45 85" stroke="url(#skinGrad)" strokeWidth="10" strokeLinecap="round" fill="none" />
        <Path d="M122 85 L145 70 L155 85" stroke="url(#skinGrad)" strokeWidth="10" strokeLinecap="round" fill="none" />

        {/* Hands holding rope */}
        <Circle cx="45" cy="88" r="6" fill="url(#skinGrad)" />
        <Circle cx="155" cy="88" r="6" fill="url(#skinGrad)" />

        {/* Jump rope */}
        <Path d="M45 88 Q100 140, 155 88" stroke={Colors.accent} strokeWidth="3" fill="none" strokeDasharray="8 4" />

        {/* Pants/Leggings */}
        <Path d="M85 108 L80 160" stroke="url(#pantsGrad)" strokeWidth="14" strokeLinecap="round" />
        <Path d="M115 108 L120 160" stroke="url(#pantsGrad)" strokeWidth="14" strokeLinecap="round" />

        {/* Shoes */}
        <Ellipse cx="78" cy="165" rx="10" ry="6" fill="#FFFFFF" />
        <Ellipse cx="122" cy="165" rx="10" ry="6" fill="#FFFFFF" />
    </Svg>
);

// Timer/Rest Person with Headphones
export const RestDayIllustration = ({ size = 200 }) => (
    <Svg width={size} height={size} viewBox="0 0 200 200">
        <Defs>
            <LinearGradient id="restSkinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <Stop offset="0%" stopColor="#FFE4D4" />
                <Stop offset="100%" stopColor="#FFD4C4" />
            </LinearGradient>
            <LinearGradient id="headphoneGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <Stop offset="0%" stopColor="#333" />
                <Stop offset="100%" stopColor="#555" />
            </LinearGradient>
        </Defs>

        {/* Background */}
        <Circle cx="100" cy="100" r="90" fill={Colors.backgroundTertiary} />

        {/* Hair */}
        <Ellipse cx="100" cy="60" rx="35" ry="25" fill="#4A3628" />

        {/* Face */}
        <Circle cx="100" cy="70" r="25" fill="url(#restSkinGrad)" />

        {/* Headphones band */}
        <Path d="M70 55 Q100 35, 130 55" stroke="url(#headphoneGrad)" strokeWidth="6" fill="none" />

        {/* Headphone cups */}
        <Rect x="60" y="55" width="18" height="25" rx="8" fill="url(#headphoneGrad)" />
        <Rect x="122" y="55" width="18" height="25" rx="8" fill="url(#headphoneGrad)" />

        {/* Eyes closed (relaxed) */}
        <Path d="M90 68 Q93 72, 96 68" stroke="#4A3628" strokeWidth="2" fill="none" />
        <Path d="M104 68 Q107 72, 110 68" stroke="#4A3628" strokeWidth="2" fill="none" />

        {/* Peaceful smile */}
        <Path d="M95 80 Q100 84, 105 80" stroke="#D4A88A" strokeWidth="2" fill="none" />

        {/* Neck */}
        <Rect x="92" y="95" width="16" height="15" fill="url(#restSkinGrad)" />

        {/* Shoulders/top */}
        <Path d="M70 110 Q100 105, 130 110 L125 140 Q100 135, 75 140 Z" fill={Colors.primaryLight} />

        {/* Arms touching headphones */}
        <Path d="M72 115 L65 80 L70 65" stroke="url(#restSkinGrad)" strokeWidth="10" strokeLinecap="round" fill="none" />
        <Path d="M128 115 L135 80 L130 65" stroke="url(#restSkinGrad)" strokeWidth="10" strokeLinecap="round" fill="none" />

        {/* Hands */}
        <Circle cx="70" cy="63" r="6" fill="url(#restSkinGrad)" />
        <Circle cx="130" cy="63" r="6" fill="url(#restSkinGrad)" />

        {/* Sound waves */}
        <Path d="M50 65 Q45 70, 50 75" stroke={Colors.primary} strokeWidth="2" fill="none" opacity="0.5" />
        <Path d="M45 60 Q38 70, 45 80" stroke={Colors.primary} strokeWidth="2" fill="none" opacity="0.3" />
        <Path d="M150 65 Q155 70, 150 75" stroke={Colors.primary} strokeWidth="2" fill="none" opacity="0.5" />
        <Path d="M155 60 Q162 70, 155 80" stroke={Colors.primary} strokeWidth="2" fill="none" opacity="0.3" />
    </Svg>
);

// Flame/Streak Illustration - Softer style
export const FlameIllustration = ({ size = 60 }) => (
    <Svg width={size} height={size} viewBox="0 0 60 60">
        <Defs>
            <LinearGradient id="flameGradSoft" x1="50%" y1="100%" x2="50%" y2="0%">
                <Stop offset="0%" stopColor="#FF9671" />
                <Stop offset="50%" stopColor="#FFA585" />
                <Stop offset="100%" stopColor="#FFD93D" />
            </LinearGradient>
        </Defs>
        <Path
            d="M30 8 C42 20, 50 28, 47 42 C45 52, 35 55, 30 55 C25 55, 15 52, 13 42 C10 28, 18 20, 30 8"
            fill="url(#flameGradSoft)"
        />
        <Ellipse cx="30" cy="45" rx="8" ry="10" fill="#FFF" opacity="0.4" />
    </Svg>
);

// Trophy - Clean style
export const TrophyIllustration = ({ size = 100 }) => (
    <Svg width={size} height={size} viewBox="0 0 100 100">
        <Defs>
            <LinearGradient id="trophyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <Stop offset="0%" stopColor="#FFD93D" />
                <Stop offset="100%" stopColor="#FFC107" />
            </LinearGradient>
        </Defs>
        {/* Base */}
        <Rect x="35" y="75" width="30" height="8" rx="2" fill={Colors.textMuted} />
        <Rect x="40" y="68" width="20" height="10" fill="url(#trophyGrad)" />

        {/* Cup */}
        <Path
            d="M30 25 L30 50 C30 60, 45 65, 50 65 C55 65, 70 60, 70 50 L70 25 Z"
            fill="url(#trophyGrad)"
        />

        {/* Handles */}
        <Path d="M30 32 Q18 35, 18 45 Q18 52, 28 50" stroke="url(#trophyGrad)" strokeWidth="5" fill="none" />
        <Path d="M70 32 Q82 35, 82 45 Q82 52, 72 50" stroke="url(#trophyGrad)" strokeWidth="5" fill="none" />

        {/* Star */}
        <Path d="M50 35 L52 41 L58 41 L53 45 L55 51 L50 47 L45 51 L47 45 L42 41 L48 41 Z" fill="#FFF" />
    </Svg>
);

// Dumbbell Icon - Clean
export const DumbbellIcon = ({ size = 40, color = Colors.primary }) => (
    <Svg width={size} height={size} viewBox="0 0 40 40">
        <Rect x="4" y="16" width="6" height="8" rx="2" fill={color} />
        <Rect x="30" y="16" width="6" height="8" rx="2" fill={color} />
        <Rect x="8" y="18" width="24" height="4" rx="2" fill={color} opacity="0.7" />
        <Rect x="1" y="17" width="5" height="6" rx="1" fill={color} opacity="0.9" />
        <Rect x="34" y="17" width="5" height="6" rx="1" fill={color} opacity="0.9" />
    </Svg>
);

// Running Person
export const RunningIcon = ({ size = 50, color = Colors.primary }) => (
    <Svg width={size} height={size} viewBox="0 0 50 50">
        <Circle cx="32" cy="10" r="6" fill={color} />
        <Path d="M28 16 L32 28" stroke={color} strokeWidth="4" strokeLinecap="round" />
        <Path d="M25 22 L18 18" stroke={color} strokeWidth="3" strokeLinecap="round" />
        <Path d="M30 20 L40 16" stroke={color} strokeWidth="3" strokeLinecap="round" />
        <Path d="M30 28 L38 40" stroke={color} strokeWidth="4" strokeLinecap="round" />
        <Path d="M30 28 L20 42" stroke={color} strokeWidth="4" strokeLinecap="round" />
    </Svg>
);

// Target Icon
export const TargetIcon = ({ size = 40, color = Colors.success }) => (
    <Svg width={size} height={size} viewBox="0 0 40 40">
        <Circle cx="20" cy="20" r="16" stroke={color} strokeWidth="2" fill="none" opacity="0.3" />
        <Circle cx="20" cy="20" r="10" stroke={color} strokeWidth="2" fill="none" opacity="0.5" />
        <Circle cx="20" cy="20" r="5" fill={color} />
    </Svg>
);

// Image Placeholder Component for fitness photos
export const ImagePlaceholder = ({ size = 200, type = 'workout' }) => {
    const icons = {
        workout: 'M30 8 C42 20, 50 28, 47 42 C45 52, 35 55, 30 55 C25 55, 15 52, 13 42 C10 28, 18 20, 30 8',
        profile: 'M30 25 A10 10 0 1 1 30 5 A10 10 0 1 1 30 25 M15 55 Q15 40 30 35 Q45 40 45 55',
        timer: 'M30 10 L30 30 L42 38'
    };

    return (
        <Svg width={size} height={size} viewBox="0 0 60 60">
            <Rect x="0" y="0" width="60" height="60" rx="12" fill={Colors.backgroundTertiary} />
            <Circle cx="30" cy="25" r="10" fill={Colors.primary} opacity="0.3" />
            <Rect x="15" y="40" width="30" height="4" rx="2" fill={Colors.primary} opacity="0.3" />
            <Rect x="20" y="48" width="20" height="4" rx="2" fill={Colors.primary} opacity="0.2" />
        </Svg>
    );
};

export default {
    WorkoutHeroIllustration,
    RestDayIllustration,
    FlameIllustration,
    TrophyIllustration,
    DumbbellIcon,
    RunningIcon,
    TargetIcon,
    ImagePlaceholder,
};
