import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    ActivityIndicator,
    Dimensions,
    Image
} from 'react-native';
import Animated, {
    FadeInUp,
    FadeInDown,
    FadeInLeft,
    ZoomIn,
    BounceIn,
    withSpring,
    useSharedValue,
    useAnimatedStyle,
    withRepeat,
    withSequence,
    withTiming,
    Easing,
} from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { useWorkout } from '../../context/WorkoutContext';
import { Colors, Spacing, BorderRadius, FontSizes, Shadows } from '../../constants/theme';
import { getIntensityColor } from '../../data/workouts';
import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import {
    AnimatedProgressBar,
    FloatingElement,
    GlowEffect,
    CelebrationAnimation
} from '../../components/AnimatedComponents';
import {
    WorkoutHeroIllustration,
    RestDayIllustration,
    FlameIllustration,
    TrophyIllustration
} from '../../components/Illustrations';
import { getWorkoutImage, FITNESS_IMAGES } from '../../constants/fitnessImages';

const { width } = Dimensions.get('window');
const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export default function DailyDashboard() {
    const {
        currentDay,
        getTodayWorkout,
        completeDay,
        isDayCompleted,
        streak,
        completionPercent,
        isLoading
    } = useWorkout();
    const router = useRouter();
    const [showCelebration, setShowCelebration] = useState(false);

    const workout = getTodayWorkout();
    const isCompleted = isDayCompleted(currentDay);

    // Animated values for button pulse
    const buttonScale = useSharedValue(1);

    useEffect(() => {
        if (!isCompleted) {
            buttonScale.value = withRepeat(
                withSequence(
                    withTiming(1.02, { duration: 1500, easing: Easing.inOut(Easing.ease) }),
                    withTiming(1, { duration: 1500, easing: Easing.inOut(Easing.ease) })
                ),
                -1,
                true
            );
        }
    }, [isCompleted]);

    const buttonAnimatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: buttonScale.value }],
    }));

    if (isLoading) {
        return (
            <View style={styles.loadingContainer}>
                <Animated.View entering={ZoomIn.springify()}>
                    <ActivityIndicator size="large" color={Colors.primary} />
                </Animated.View>
                <Animated.Text
                    entering={FadeInUp.delay(200).springify()}
                    style={styles.loadingText}
                >
                    Loading your workout...
                </Animated.Text>
            </View>
        );
    }

    const handleCompleteWorkout = () => {
        if (!isCompleted) {
            setShowCelebration(true);
            completeDay(currentDay);
            setTimeout(() => setShowCelebration(false), 3000);
        }
    };

    const handleExercisePress = (exercise) => {
        router.push(`/exercise/${exercise.id}`);
    };

    return (
        <View style={styles.container}>
            <CelebrationAnimation show={showCelebration} />

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Header */}
                <Animated.View entering={FadeInDown.delay(100).springify()} style={styles.header}>
                    <View>
                        <Text style={styles.greeting}>Day {currentDay} of 30</Text>
                        <Text style={styles.title}>{workout?.title || 'Workout'}</Text>
                    </View>
                    <Animated.View entering={BounceIn.delay(400)}>
                        <FloatingElement duration={2500}>
                            <View style={styles.streakBadge}>
                                <FlameIllustration size={28} />
                                <Text style={styles.streakText}>{streak}</Text>
                            </View>
                        </FloatingElement>
                    </Animated.View>
                </Animated.View>

                {/* Main Hero Card with Fitness Photo */}
                <Animated.View entering={FadeInUp.delay(200).springify()}>
                    <View style={styles.heroCard}>
                        <Image
                            source={{ uri: workout?.isRestDay ? FITNESS_IMAGES.rest.meditation : getWorkoutImage(currentDay) }}
                            style={styles.heroImage}
                            resizeMode="cover"
                        />
                        <LinearGradient
                            colors={['transparent', 'rgba(0,0,0,0.7)']}
                            style={styles.heroImageOverlay}
                        >
                            <Text style={styles.heroWorkoutTitle}>{workout?.title || 'Workout'}</Text>
                            <Text style={styles.heroWorkoutSubtitle}>
                                {workout?.isRestDay ? 'Recovery & Relaxation' : `${workout?.exercises?.length || 0} exercises • ${workout?.duration || 0} min`}
                            </Text>
                        </LinearGradient>

                        {/* Stats overlay at top */}
                        <View style={styles.heroStatsOverlay}>
                            <View style={styles.statPillOverlay}>
                                <Text style={styles.statPillNumberOverlay}>{currentDay}</Text>
                                <Text style={styles.statPillLabelOverlay}>DAY</Text>
                            </View>
                            <View style={styles.statPillOverlay}>
                                <Text style={styles.statPillNumberOverlay}>{workout?.duration || 0}</Text>
                                <Text style={styles.statPillLabelOverlay}>MIN</Text>
                            </View>
                        </View>

                        {/* Intensity bars like reference */}
                        <View style={styles.intensityBarsOverlay}>
                            {['#A8E6CF', '#FFD93D', '#FF9671', '#FF6B6B'].map((color, index) => (
                                <View
                                    key={index}
                                    style={[
                                        styles.intensityBar,
                                        { backgroundColor: color },
                                        workout?.week === index + 1 && styles.intensityBarActive
                                    ]}
                                />
                            ))}
                        </View>
                    </View>
                </Animated.View>

                {/* Progress Card */}
                <Animated.View
                    entering={FadeInUp.delay(300).springify()}
                    style={styles.progressCard}
                >
                    <View style={styles.progressHeader}>
                        <Text style={styles.progressLabel}>Progress</Text>
                        <Text style={styles.progressPercent}>{completionPercent}%</Text>
                    </View>
                    <AnimatedProgressBar progress={completionPercent} height={8} color={Colors.primary} />
                </Animated.View>

                {/* Rest Day UI */}
                {workout?.isRestDay ? (
                    <Animated.View
                        entering={FadeInUp.delay(400).springify()}
                        style={styles.restDayCard}
                    >
                        <Ionicons name="bed-outline" size={32} color={Colors.accent} />
                        <Text style={styles.restDayTitle}>Rest Day!</Text>
                        <Text style={styles.restDaySubtitle}>
                            Take it easy today. Light stretching recommended.
                        </Text>
                        {!isCompleted && (
                            <TouchableOpacity style={styles.completeButton} onPress={handleCompleteWorkout}>
                                <Ionicons name="checkmark-circle" size={22} color="#fff" />
                                <Text style={styles.completeButtonText}>Mark as Complete</Text>
                            </TouchableOpacity>
                        )}
                    </Animated.View>
                ) : (
                    <>
                        {/* Exercise List */}
                        <Animated.Text
                            entering={FadeInLeft.delay(400).springify()}
                            style={styles.sectionTitle}
                        >
                            Today's Exercises
                        </Animated.Text>

                        {workout?.exercises.map((exercise, index) => (
                            <AnimatedTouchable
                                key={exercise.id}
                                entering={FadeInUp.delay(450 + index * 60).springify()}
                                style={styles.exerciseCard}
                                onPress={() => handleExercisePress(exercise)}
                                activeOpacity={0.7}
                            >
                                <View style={styles.exerciseNumber}>
                                    <Text style={styles.exerciseNumberText}>{index + 1}</Text>
                                </View>
                                <View style={styles.exerciseInfo}>
                                    <Text style={styles.exerciseName}>{exercise.name}</Text>
                                    <View style={styles.exerciseStats}>
                                        <View style={styles.statChip}>
                                            <Ionicons name="refresh-outline" size={12} color={Colors.primary} />
                                            <Text style={styles.statChipText}>{exercise.sets} sets</Text>
                                        </View>
                                        <View style={styles.statChip}>
                                            <Ionicons name="repeat-outline" size={12} color={Colors.accent} />
                                            <Text style={styles.statChipText}>{exercise.reps} reps</Text>
                                        </View>
                                    </View>
                                </View>
                                <Ionicons name="chevron-forward" size={20} color={Colors.textMuted} />
                            </AnimatedTouchable>
                        ))}
                    </>
                )}

                {/* Cool Down Card - shows after workout completion */}
                {isCompleted && !workout?.isRestDay && (
                    <Animated.View entering={FadeInUp.delay(500).springify()} style={styles.coolDownCard}>
                        <Image
                            source={{ uri: FITNESS_IMAGES.rest.meditation }}
                            style={styles.coolDownImage}
                            resizeMode="cover"
                        />
                        <LinearGradient
                            colors={['transparent', 'rgba(0,0,0,0.7)']}
                            style={styles.coolDownOverlay}
                        >
                            <Text style={styles.coolDownTitle}>Cool Down</Text>
                            <Text style={styles.coolDownSubtitle}>
                                Take 5 minutes to relax and bring your body to rest
                            </Text>
                            <TouchableOpacity style={styles.coolDownButton}>
                                <Ionicons name="leaf-outline" size={16} color={Colors.primary} />
                                <Text style={styles.coolDownButtonText}>Relax!</Text>
                            </TouchableOpacity>
                        </LinearGradient>
                    </Animated.View>
                )}

                <View style={{ height: 120 }} />
            </ScrollView>

            {/* Complete Workout Button - only show when NOT completed */}
            {!workout?.isRestDay && !isCompleted && (
                <Animated.View entering={FadeInUp.delay(700).springify()} style={styles.buttonContainer}>
                    <Animated.View style={buttonAnimatedStyle}>
                        <TouchableOpacity
                            style={styles.completeButton}
                            onPress={handleCompleteWorkout}
                        >
                            <Text style={styles.completeButtonText}>Start Workout</Text>
                            <Ionicons name="arrow-forward" size={20} color="#fff" />
                        </TouchableOpacity>
                    </Animated.View>
                </Animated.View>
            )}

            {workout?.isRestDay && isCompleted && (
                <Animated.View entering={BounceIn} style={styles.completedBadge}>
                    <Ionicons name="checkmark-circle" size={24} color={Colors.success} />
                    <Text style={styles.completedBadgeText}>Day Complete!</Text>
                </Animated.View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.background,
    },
    loadingText: {
        color: Colors.textSecondary,
        marginTop: Spacing.md,
        fontSize: FontSizes.md,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        padding: Spacing.lg,
        paddingTop: 60,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: Spacing.lg,
    },
    greeting: {
        color: Colors.primary,
        fontSize: FontSizes.sm,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: 4,
    },
    title: {
        color: Colors.text,
        fontSize: FontSizes.xxl,
        fontWeight: '800',
    },
    streakBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.card,
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
        borderRadius: BorderRadius.xl,
        gap: 4,
        ...Shadows.md,
    },
    streakText: {
        color: Colors.text,
        fontSize: FontSizes.lg,
        fontWeight: '700',
    },
    heroCard: {
        backgroundColor: Colors.card,
        borderRadius: BorderRadius.xxl,
        marginBottom: Spacing.lg,
        overflow: 'hidden',
        height: 280,
        ...Shadows.card,
    },
    heroImage: {
        width: '100%',
        height: '100%',
        position: 'absolute',
    },
    heroImageOverlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: Spacing.lg,
        paddingTop: Spacing.xl,
    },
    heroWorkoutTitle: {
        color: '#fff',
        fontSize: FontSizes.xxl,
        fontWeight: '800',
        marginBottom: 4,
        textShadowColor: 'rgba(0,0,0,0.3)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 3,
    },
    heroWorkoutSubtitle: {
        color: 'rgba(255,255,255,0.9)',
        fontSize: FontSizes.md,
    },
    heroStatsOverlay: {
        position: 'absolute',
        top: Spacing.md,
        right: Spacing.md,
        flexDirection: 'row',
        gap: Spacing.sm,
    },
    statPillOverlay: {
        backgroundColor: 'rgba(255,255,255,0.95)',
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
        borderRadius: BorderRadius.lg,
        alignItems: 'center',
        minWidth: 50,
    },
    statPillNumberOverlay: {
        color: Colors.text,
        fontSize: FontSizes.lg,
        fontWeight: '800',
    },
    statPillLabelOverlay: {
        color: Colors.textMuted,
        fontSize: 9,
        fontWeight: '600',
        letterSpacing: 0.5,
    },
    intensityBarsOverlay: {
        position: 'absolute',
        bottom: Spacing.md,
        right: Spacing.md,
        flexDirection: 'row',
        gap: 4,
    },
    heroContent: {
        alignItems: 'center',
    },
    heroStats: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: Spacing.md,
        marginBottom: Spacing.md,
    },
    statPill: {
        backgroundColor: Colors.backgroundTertiary,
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
        borderRadius: BorderRadius.lg,
        alignItems: 'center',
        minWidth: 60,
    },
    statPillNumber: {
        color: Colors.text,
        fontSize: FontSizes.xl,
        fontWeight: '800',
    },
    statPillLabel: {
        color: Colors.textMuted,
        fontSize: FontSizes.xs,
    },
    intensityBars: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: Spacing.sm,
        marginTop: Spacing.md,
    },
    intensityBar: {
        width: 40,
        height: 5,
        borderRadius: BorderRadius.full,
        opacity: 0.4,
    },
    intensityBarActive: {
        opacity: 1,
        height: 6,
    },
    progressCard: {
        backgroundColor: Colors.card,
        borderRadius: BorderRadius.xl,
        padding: Spacing.lg,
        marginBottom: Spacing.lg,
        ...Shadows.sm,
    },
    progressHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.sm,
    },
    progressLabel: {
        color: Colors.textSecondary,
        fontSize: FontSizes.sm,
    },
    progressPercent: {
        color: Colors.primary,
        fontSize: FontSizes.lg,
        fontWeight: '700',
    },
    restDayCard: {
        backgroundColor: Colors.card,
        borderRadius: BorderRadius.xl,
        padding: Spacing.xl,
        alignItems: 'center',
        ...Shadows.sm,
    },
    restDayTitle: {
        color: Colors.text,
        fontSize: FontSizes.xl,
        fontWeight: '700',
        marginTop: Spacing.md,
        marginBottom: Spacing.xs,
    },
    restDaySubtitle: {
        color: Colors.textSecondary,
        fontSize: FontSizes.md,
        textAlign: 'center',
        marginBottom: Spacing.lg,
    },
    sectionTitle: {
        color: Colors.text,
        fontSize: FontSizes.lg,
        fontWeight: '700',
        marginBottom: Spacing.md,
    },
    exerciseCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.card,
        borderRadius: BorderRadius.xl,
        padding: Spacing.md,
        marginBottom: Spacing.sm,
        ...Shadows.sm,
    },
    exerciseNumber: {
        width: 36,
        height: 36,
        borderRadius: BorderRadius.full,
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    exerciseNumberText: {
        color: '#fff',
        fontSize: FontSizes.md,
        fontWeight: '700',
    },
    exerciseInfo: {
        flex: 1,
    },
    exerciseName: {
        color: Colors.text,
        fontSize: FontSizes.md,
        fontWeight: '600',
        marginBottom: 4,
    },
    exerciseStats: {
        flexDirection: 'row',
        gap: Spacing.sm,
    },
    statChip: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.backgroundTertiary,
        paddingHorizontal: Spacing.sm,
        paddingVertical: 3,
        borderRadius: BorderRadius.full,
        gap: 4,
    },
    statChipText: {
        color: Colors.textSecondary,
        fontSize: FontSizes.xs,
    },
    buttonContainer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: Spacing.lg,
        backgroundColor: Colors.background,
    },
    completeButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: Colors.primary,
        paddingVertical: Spacing.md,
        paddingHorizontal: Spacing.lg,
        borderRadius: BorderRadius.xl,
        gap: Spacing.sm,
        ...Shadows.card,
    },
    completedButton: {
        backgroundColor: Colors.success,
    },
    completeButtonText: {
        color: '#fff',
        fontSize: FontSizes.lg,
        fontWeight: '700',
    },
    completedBadge: {
        position: 'absolute',
        bottom: Spacing.xl,
        alignSelf: 'center',
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.card,
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.md,
        borderRadius: BorderRadius.full,
        gap: Spacing.sm,
        ...Shadows.md,
    },
    completedBadgeText: {
        color: Colors.success,
        fontSize: FontSizes.md,
        fontWeight: '600',
    },
    coolDownCard: {
        borderRadius: BorderRadius.xxl,
        overflow: 'hidden',
        height: 180,
        marginTop: Spacing.lg,
        ...Shadows.card,
    },
    coolDownImage: {
        width: '100%',
        height: '100%',
        position: 'absolute',
    },
    coolDownOverlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: Spacing.lg,
        paddingTop: Spacing.xl,
    },
    coolDownTitle: {
        color: '#fff',
        fontSize: FontSizes.xl,
        fontWeight: '800',
    },
    coolDownSubtitle: {
        color: 'rgba(255,255,255,0.85)',
        fontSize: FontSizes.sm,
        marginTop: 4,
        marginBottom: Spacing.sm,
    },
    coolDownButton: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        backgroundColor: Colors.primary,
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
        borderRadius: BorderRadius.lg,
        gap: 6,
    },
    coolDownButtonText: {
        color: '#fff',
        fontSize: FontSizes.sm,
        fontWeight: '600',
    },
});
