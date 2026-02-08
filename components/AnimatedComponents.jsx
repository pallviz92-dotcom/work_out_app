// Animated components for the workout app
import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withSpring,
    withTiming,
    withRepeat,
    withSequence,
    withDelay,
    Easing,
    interpolate,
    FadeIn,
    FadeInUp,
    FadeInDown,
    FadeInLeft,
    FadeInRight,
    ZoomIn,
    BounceIn,
    SlideInRight,
    SlideInLeft,
    Layout,
} from 'react-native-reanimated';
import { Colors } from '../constants/theme';

const { width } = Dimensions.get('window');

// Animated card wrapper with entrance animation
export const AnimatedCard = ({ children, delay = 0, style }) => {
    const scale = useSharedValue(0.8);
    const opacity = useSharedValue(0);

    useEffect(() => {
        const timeout = setTimeout(() => {
            scale.value = withSpring(1, { damping: 12, stiffness: 100 });
            opacity.value = withTiming(1, { duration: 400 });
        }, delay);
        return () => clearTimeout(timeout);
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
        opacity: opacity.value,
    }));

    return <Animated.View style={[style, animatedStyle]}>{children}</Animated.View>;
};

// Pulse animation for buttons
export const PulseButton = ({ children, style, onPress, disabled }) => {
    const scale = useSharedValue(1);

    useEffect(() => {
        if (!disabled) {
            scale.value = withRepeat(
                withSequence(
                    withTiming(1.02, { duration: 1000, easing: Easing.inOut(Easing.ease) }),
                    withTiming(1, { duration: 1000, easing: Easing.inOut(Easing.ease) })
                ),
                -1,
                true
            );
        } else {
            scale.value = withTiming(1, { duration: 300 });
        }
    }, [disabled]);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
    }));

    return (
        <Animated.View style={animatedStyle}>
            <Animated.View style={style}>{children}</Animated.View>
        </Animated.View>
    );
};

// Floating animation effect
export const FloatingElement = ({ children, style, duration = 3000 }) => {
    const translateY = useSharedValue(0);

    useEffect(() => {
        translateY.value = withRepeat(
            withSequence(
                withTiming(-10, { duration: duration / 2, easing: Easing.inOut(Easing.ease) }),
                withTiming(0, { duration: duration / 2, easing: Easing.inOut(Easing.ease) })
            ),
            -1,
            true
        );
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ translateY: translateY.value }],
    }));

    return <Animated.View style={[style, animatedStyle]}>{children}</Animated.View>;
};

// Shake animation for icons
export const ShakeIcon = ({ children, style, trigger }) => {
    const rotation = useSharedValue(0);

    useEffect(() => {
        if (trigger) {
            rotation.value = withSequence(
                withTiming(-15, { duration: 50 }),
                withRepeat(withTiming(15, { duration: 100 }), 3, true),
                withTiming(0, { duration: 50 })
            );
        }
    }, [trigger]);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ rotate: `${rotation.value}deg` }],
    }));

    return <Animated.View style={[style, animatedStyle]}>{children}</Animated.View>;
};

// Progress bar with animated fill
export const AnimatedProgressBar = ({ progress, height = 8, color = Colors.primary }) => {
    const widthAnim = useSharedValue(0);

    useEffect(() => {
        widthAnim.value = withSpring(progress, { damping: 15, stiffness: 50 });
    }, [progress]);

    const animatedStyle = useAnimatedStyle(() => ({
        width: `${widthAnim.value}%`,
    }));

    return (
        <View style={[styles.progressContainer, { height }]}>
            <Animated.View style={[styles.progressFill, { backgroundColor: color }, animatedStyle]} />
        </View>
    );
};

// Glow effect animation
export const GlowEffect = ({ children, style, color = Colors.primary }) => {
    const opacity = useSharedValue(0.4);

    useEffect(() => {
        opacity.value = withRepeat(
            withSequence(
                withTiming(0.8, { duration: 1500, easing: Easing.inOut(Easing.ease) }),
                withTiming(0.4, { duration: 1500, easing: Easing.inOut(Easing.ease) })
            ),
            -1,
            true
        );
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
        shadowOpacity: opacity.value,
    }));

    return (
        <Animated.View
            style={[
                style,
                animatedStyle,
                {
                    shadowColor: color,
                    shadowOffset: { width: 0, height: 0 },
                    shadowRadius: 20,
                    elevation: 10,
                },
            ]}
        >
            {children}
        </Animated.View>
    );
};

// Confetti particle animation
export const ConfettiParticle = ({ delay = 0, color }) => {
    const translateY = useSharedValue(-50);
    const translateX = useSharedValue(0);
    const opacity = useSharedValue(0);
    const rotation = useSharedValue(0);

    useEffect(() => {
        const randomX = (Math.random() - 0.5) * 200;

        setTimeout(() => {
            opacity.value = withTiming(1, { duration: 200 });
            translateY.value = withTiming(400, { duration: 2000, easing: Easing.out(Easing.quad) });
            translateX.value = withTiming(randomX, { duration: 2000 });
            rotation.value = withTiming(360 * 3, { duration: 2000 });

            setTimeout(() => {
                opacity.value = withTiming(0, { duration: 500 });
            }, 1500);
        }, delay);
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [
            { translateY: translateY.value },
            { translateX: translateX.value },
            { rotate: `${rotation.value}deg` },
        ],
        opacity: opacity.value,
    }));

    return (
        <Animated.View
            style={[
                styles.confetti,
                animatedStyle,
                { backgroundColor: color },
            ]}
        />
    );
};

// Celebration animation with multiple confetti
export const CelebrationAnimation = ({ show }) => {
    if (!show) return null;

    const confettiColors = [Colors.primary, Colors.secondary, Colors.success, Colors.warning, '#FF6B9D', '#9B59B6'];
    const particles = [];

    for (let i = 0; i < 30; i++) {
        particles.push(
            <ConfettiParticle
                key={i}
                delay={i * 50}
                color={confettiColors[i % confettiColors.length]}
            />
        );
    }

    return (
        <View style={styles.celebrationContainer}>
            {particles}
        </View>
    );
};

// Counter animation
export const AnimatedCounter = ({ value, style }) => {
    const animatedValue = useSharedValue(0);

    useEffect(() => {
        animatedValue.value = withSpring(value, { damping: 12, stiffness: 80 });
    }, [value]);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: interpolate(animatedValue.value, [value - 1, value], [1.2, 1]) }],
    }));

    return (
        <Animated.Text style={[style, animatedStyle]}>
            {value}
        </Animated.Text>
    );
};

// Stagger children animation wrapper
export const StaggeredList = ({ children, staggerDelay = 100 }) => {
    return React.Children.map(children, (child, index) => (
        <Animated.View
            entering={FadeInUp.delay(index * staggerDelay).springify()}
            layout={Layout.springify()}
        >
            {child}
        </Animated.View>
    ));
};

// Export entering animations for easy use
export const Animations = {
    FadeIn,
    FadeInUp,
    FadeInDown,
    FadeInLeft,
    FadeInRight,
    ZoomIn,
    BounceIn,
    SlideInRight,
    SlideInLeft,
};

const styles = StyleSheet.create({
    progressContainer: {
        backgroundColor: Colors.backgroundTertiary,
        borderRadius: 100,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        borderRadius: 100,
    },
    confetti: {
        position: 'absolute',
        width: 10,
        height: 10,
        borderRadius: 2,
        left: '50%',
        top: 0,
    },
    celebrationContainer: {
        ...StyleSheet.absoluteFillObject,
        pointerEvents: 'none',
        zIndex: 1000,
        overflow: 'hidden',
    },
});
