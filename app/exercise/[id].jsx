import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Image,
    Dimensions,
} from 'react-native';
import Animated, {
    FadeInUp,
    FadeInDown,
    FadeInLeft,
    ZoomIn,
    BounceIn,
    withRepeat,
    withSequence,
    withTiming,
    useSharedValue,
    useAnimatedStyle,
    Easing,
} from 'react-native-reanimated';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Colors, Spacing, BorderRadius, FontSizes, Shadows } from '../../constants/theme';
import { WORKOUT_PLAN } from '../../data/workouts';
import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { FloatingElement, GlowEffect } from '../../components/AnimatedComponents';
import { DumbbellIcon, TargetIcon } from '../../components/Illustrations';
import { getCategoryImage, FITNESS_IMAGES } from '../../constants/fitnessImages';

const { width } = Dimensions.get('window');

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export default function ExerciseDetailScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const [timer, setTimer] = useState(null);
    const [isTimerRunning, setIsTimerRunning] = useState(false);
    const [timeLeft, setTimeLeft] = useState(0);

    const timerScale = useSharedValue(1);

    useEffect(() => {
        if (isTimerRunning && timeLeft <= 5 && timeLeft > 0) {
            timerScale.value = withRepeat(
                withSequence(
                    withTiming(1.08, { duration: 200, easing: Easing.out(Easing.ease) }),
                    withTiming(1, { duration: 200, easing: Easing.in(Easing.ease) })
                ),
                -1,
                false
            );
        } else {
            timerScale.value = withTiming(1, { duration: 200 });
        }
    }, [isTimerRunning, timeLeft]);

    const timerAnimatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: timerScale.value }],
    }));

    const findExercise = () => {
        for (const workout of WORKOUT_PLAN) {
            const exercise = workout.exercises.find(e => e.id === id);
            if (exercise) {
                return { exercise, workout };
            }
        }
        return { exercise: null, workout: null };
    };

    const { exercise, workout } = findExercise();

    useEffect(() => {
        let interval = null;
        if (isTimerRunning && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft(prev => prev - 1);
            }, 1000);
        } else if (timeLeft === 0 && isTimerRunning) {
            setIsTimerRunning(false);
        }
        return () => clearInterval(interval);
    }, [isTimerRunning, timeLeft]);

    const startRestTimer = () => {
        if (exercise) {
            setTimeLeft(exercise.rest);
            setIsTimerRunning(true);
        }
    };

    const resetTimer = () => {
        setIsTimerRunning(false);
        setTimeLeft(0);
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    if (!exercise) {
        return (
            <View style={styles.container}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                        <Ionicons name="close" size={24} color={Colors.text} />
                    </TouchableOpacity>
                </View>
                <View style={styles.notFound}>
                    <Animated.View entering={BounceIn}>
                        <Ionicons name="alert-circle-outline" size={64} color={Colors.textMuted} />
                    </Animated.View>
                    <Animated.Text entering={FadeInUp.delay(200)} style={styles.notFoundText}>
                        Exercise not found
                    </Animated.Text>
                </View>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {/* Hero Image Header */}
            <Animated.View entering={FadeInDown.springify()} style={styles.heroImageContainer}>
                <Image
                    source={{ uri: getCategoryImage(exercise.targetMuscles[0]) }}
                    style={styles.heroImage}
                    resizeMode="cover"
                />
                <LinearGradient
                    colors={['rgba(0,0,0,0.4)', 'transparent', 'rgba(0,0,0,0.6)']}
                    style={styles.heroOverlay}
                />

                {/* Back Button */}
                <TouchableOpacity onPress={() => router.back()} style={styles.backButtonOverlay}>
                    <Ionicons name="arrow-back" size={24} color="#fff" />
                </TouchableOpacity>

                {/* Exercise Title */}
                <View style={styles.heroTitleContainer}>
                    <Text style={styles.heroExerciseName}>{exercise.name}</Text>
                    <View style={styles.heroBadge}>
                        <Ionicons name="calendar-outline" size={14} color="#fff" />
                        <Text style={styles.heroBadgeText}>Day {workout.day}</Text>
                    </View>
                </View>
            </Animated.View>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
            >

                {/* Day Badge */}
                <Animated.View entering={FadeInUp.delay(150)} style={styles.dayBadge}>
                    <Text style={styles.dayBadgeText}>Day {workout.day} • {workout.title}</Text>
                </Animated.View>

                {/* Stats Row */}
                <View style={styles.statsRow}>
                    <Animated.View entering={FadeInUp.delay(200).springify()} style={styles.statCard}>
                        <Ionicons name="layers-outline" size={20} color={Colors.primary} />
                        <Text style={styles.statValue}>{exercise.sets}</Text>
                        <Text style={styles.statLabel}>Sets</Text>
                    </Animated.View>
                    <Animated.View entering={FadeInUp.delay(250).springify()} style={styles.statCard}>
                        <Ionicons name="repeat-outline" size={20} color={Colors.accent} />
                        <Text style={styles.statValue}>{exercise.reps}</Text>
                        <Text style={styles.statLabel}>Reps</Text>
                    </Animated.View>
                    <Animated.View entering={FadeInUp.delay(300).springify()} style={styles.statCard}>
                        <Ionicons name="timer-outline" size={20} color={Colors.accentPeach} />
                        <Text style={styles.statValue}>{exercise.rest}s</Text>
                        <Text style={styles.statLabel}>Rest</Text>
                    </Animated.View>
                </View>

                {/* Timer Section */}
                <Animated.View entering={FadeInUp.delay(350).springify()} style={styles.timerCard}>
                    <Text style={styles.sectionTitle}>⏱️ Rest Timer</Text>
                    <Animated.Text style={[
                        styles.timerDisplay,
                        timerAnimatedStyle,
                        timeLeft <= 5 && timeLeft > 0 && styles.timerWarning
                    ]}>
                        {formatTime(timeLeft || exercise.rest)}
                    </Animated.Text>
                    <View style={styles.timerButtons}>
                        {!isTimerRunning ? (
                            <TouchableOpacity style={styles.timerButton} onPress={startRestTimer}>
                                <Ionicons name="play" size={18} color="#fff" />
                                <Text style={styles.timerButtonText}>Start</Text>
                            </TouchableOpacity>
                        ) : (
                            <TouchableOpacity style={[styles.timerButton, styles.timerButtonStop]} onPress={resetTimer}>
                                <Ionicons name="stop" size={18} color="#fff" />
                                <Text style={styles.timerButtonText}>Stop</Text>
                            </TouchableOpacity>
                        )}
                    </View>
                </Animated.View>

                {/* Target Muscles */}
                <Animated.View entering={FadeInUp.delay(400).springify()} style={styles.section}>
                    <Text style={styles.sectionTitle}>🎯 Target Muscles</Text>
                    <View style={styles.musclesList}>
                        {exercise.targetMuscles.map((muscle, index) => (
                            <Animated.View
                                key={index}
                                entering={FadeInLeft.delay(450 + index * 40)}
                                style={styles.muscleChip}
                            >
                                <Text style={styles.muscleChipText}>{muscle}</Text>
                            </Animated.View>
                        ))}
                    </View>
                </Animated.View>

                {/* Instructions */}
                <Animated.View entering={FadeInUp.delay(500).springify()} style={styles.section}>
                    <Text style={styles.sectionTitle}>📋 Instructions</Text>
                    <View style={styles.instructionsCard}>
                        <Text style={styles.instructionsText}>{exercise.instructions}</Text>
                    </View>
                </Animated.View>

                {/* Tips */}
                <Animated.View entering={FadeInUp.delay(550).springify()} style={styles.tipsCard}>
                    <View style={styles.tipsHeader}>
                        <Ionicons name="bulb-outline" size={18} color={Colors.accentYellow} />
                        <Text style={styles.tipsTitle}>Pro Tips</Text>
                    </View>
                    <Text style={styles.tipsText}>
                        • Form over speed{'\n'}
                        • Breathe steadily{'\n'}
                        • Stay hydrated
                    </Text>
                </Animated.View>

                <View style={{ height: Spacing.xxl }} />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    heroImageContainer: {
        height: 220,
        position: 'relative',
    },
    heroImage: {
        width: '100%',
        height: '100%',
        position: 'absolute',
    },
    heroOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
    },
    backButtonOverlay: {
        position: 'absolute',
        top: 50,
        left: Spacing.lg,
        width: 40,
        height: 40,
        borderRadius: BorderRadius.full,
        backgroundColor: 'rgba(0,0,0,0.3)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    heroTitleContainer: {
        position: 'absolute',
        bottom: Spacing.lg,
        left: Spacing.lg,
        right: Spacing.lg,
    },
    heroExerciseName: {
        color: '#fff',
        fontSize: FontSizes.xxl,
        fontWeight: '800',
        marginBottom: Spacing.xs,
        textShadowColor: 'rgba(0,0,0,0.3)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 3,
    },
    heroBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignSelf: 'flex-start',
        paddingHorizontal: Spacing.sm,
        paddingVertical: 4,
        borderRadius: BorderRadius.full,
    },
    heroBadgeText: {
        color: '#fff',
        fontSize: FontSizes.sm,
        fontWeight: '500',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: Spacing.lg,
        paddingTop: 50,
        paddingBottom: Spacing.md,
        backgroundColor: Colors.card,
        ...Shadows.sm,
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        flex: 1,
        color: Colors.text,
        fontSize: FontSizes.lg,
        fontWeight: '600',
        textAlign: 'center',
    },
    scrollView: {
        flex: 1,
    },
    content: {
        padding: Spacing.lg,
    },
    heroIcon: {
        alignItems: 'center',
        marginBottom: Spacing.md,
    },
    dayBadge: {
        alignSelf: 'center',
        backgroundColor: Colors.backgroundTertiary,
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.xs,
        borderRadius: BorderRadius.full,
        marginBottom: Spacing.lg,
    },
    dayBadgeText: {
        color: Colors.textSecondary,
        fontSize: FontSizes.sm,
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: Spacing.lg,
        gap: Spacing.sm,
    },
    statCard: {
        flex: 1,
        backgroundColor: Colors.card,
        borderRadius: BorderRadius.xl,
        padding: Spacing.md,
        alignItems: 'center',
        ...Shadows.sm,
    },
    statValue: {
        color: Colors.text,
        fontSize: FontSizes.xl,
        fontWeight: '700',
        marginTop: Spacing.xs,
    },
    statLabel: {
        color: Colors.textMuted,
        fontSize: FontSizes.xs,
    },
    timerCard: {
        backgroundColor: Colors.card,
        borderRadius: BorderRadius.xl,
        padding: Spacing.lg,
        alignItems: 'center',
        marginBottom: Spacing.lg,
        ...Shadows.sm,
    },
    sectionTitle: {
        color: Colors.text,
        fontSize: FontSizes.md,
        fontWeight: '700',
        marginBottom: Spacing.md,
    },
    timerDisplay: {
        color: Colors.text,
        fontSize: 48,
        fontWeight: '800',
        fontVariant: ['tabular-nums'],
        marginBottom: Spacing.md,
    },
    timerWarning: {
        color: Colors.error,
    },
    timerButtons: {
        flexDirection: 'row',
    },
    timerButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.primary,
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.md,
        borderRadius: BorderRadius.xl,
        gap: Spacing.sm,
    },
    timerButtonStop: {
        backgroundColor: Colors.error,
    },
    timerButtonText: {
        color: '#fff',
        fontSize: FontSizes.md,
        fontWeight: '600',
    },
    section: {
        marginBottom: Spacing.lg,
    },
    musclesList: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing.sm,
    },
    muscleChip: {
        backgroundColor: Colors.primary + '20',
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
        borderRadius: BorderRadius.full,
    },
    muscleChipText: {
        color: Colors.primary,
        fontSize: FontSizes.sm,
        fontWeight: '500',
    },
    instructionsCard: {
        backgroundColor: Colors.card,
        borderRadius: BorderRadius.xl,
        padding: Spacing.lg,
        ...Shadows.sm,
    },
    instructionsText: {
        color: Colors.text,
        fontSize: FontSizes.md,
        lineHeight: 24,
    },
    tipsCard: {
        backgroundColor: Colors.accentYellow + '15',
        borderRadius: BorderRadius.xl,
        padding: Spacing.lg,
        borderWidth: 1,
        borderColor: Colors.accentYellow + '30',
    },
    tipsHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.sm,
        marginBottom: Spacing.sm,
    },
    tipsTitle: {
        color: Colors.text,
        fontSize: FontSizes.md,
        fontWeight: '600',
    },
    tipsText: {
        color: Colors.textSecondary,
        fontSize: FontSizes.sm,
        lineHeight: 22,
    },
    notFound: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    notFoundText: {
        color: Colors.textMuted,
        fontSize: FontSizes.lg,
        marginTop: Spacing.md,
    },
});
