import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Dimensions,
    Alert
} from 'react-native';
import Animated, {
    FadeInUp,
    FadeInDown,
    FadeInLeft,
    ZoomIn,
    BounceIn,
} from 'react-native-reanimated';
import { useWorkout } from '../../context/WorkoutContext';
import { Colors, Spacing, BorderRadius, FontSizes, Shadows } from '../../constants/theme';
import Ionicons from '@expo/vector-icons/Ionicons';
import Svg, { Circle } from 'react-native-svg';
import { FloatingElement } from '../../components/AnimatedComponents';
import { TrophyIllustration, FlameIllustration, TargetIcon } from '../../components/Illustrations';

const { width } = Dimensions.get('window');
const CALENDAR_SIZE = Math.min((width - Spacing.lg * 2 - Spacing.sm * 6) / 7, 44);
const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export default function ProgressScreen() {
    const {
        completedDays,
        streak,
        completionPercent,
        toggleDayCompletion,
        isDayCompleted,
        workoutPlan,
        resetAllProgress
    } = useWorkout();

    const handleReset = () => {
        if (typeof window !== 'undefined' && window.confirm) {
            const confirmed = window.confirm('Are you sure you want to reset all progress? This cannot be undone.');
            if (confirmed) {
                resetAllProgress();
            }
        } else {
            Alert.alert(
                'Reset Progress',
                'Are you sure you want to reset all progress? This cannot be undone.',
                [
                    { text: 'Cancel', style: 'cancel' },
                    { text: 'Reset', style: 'destructive', onPress: resetAllProgress }
                ]
            );
        }
    };

    // Clean Progress Ring Component
    const ProgressRing = ({ progress, size = 150, strokeWidth = 10 }) => {
        const radius = (size - strokeWidth) / 2;
        const circumference = radius * 2 * Math.PI;
        const strokeDashoffset = circumference - (progress / 100) * circumference;

        return (
            <View style={styles.progressRingContainer}>
                <Svg width={size} height={size} style={styles.progressRing}>
                    <Circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        stroke={Colors.backgroundTertiary}
                        strokeWidth={strokeWidth}
                        fill="transparent"
                    />
                    <Circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        stroke={Colors.primary}
                        strokeWidth={strokeWidth}
                        fill="transparent"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                        rotation="-90"
                        origin={`${size / 2}, ${size / 2}`}
                    />
                </Svg>
                <View style={styles.progressRingContent}>
                    <Text style={styles.progressRingPercent}>{completionPercent}%</Text>
                    <Text style={styles.progressRingLabel}>Complete</Text>
                </View>
            </View>
        );
    };

    // Stats Card Component
    const StatCard = ({ icon, value, label, color, delay, illustration }) => (
        <Animated.View
            entering={FadeInUp.delay(delay).springify()}
            style={styles.statCard}
        >
            {illustration ? (
                <FloatingElement duration={3000 + delay}>
                    {illustration}
                </FloatingElement>
            ) : (
                <View style={[styles.statIcon, { backgroundColor: color + '20' }]}>
                    <Ionicons name={icon} size={24} color={color} />
                </View>
            )}
            <Text style={styles.statValue}>{value}</Text>
            <Text style={styles.statLabel}>{label}</Text>
        </Animated.View>
    );

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
        >
            {/* Header */}
            <Animated.View entering={FadeInDown.delay(100).springify()} style={styles.header}>
                <View>
                    <Text style={styles.subtitle}>Your Journey</Text>
                    <Text style={styles.title}>Progress</Text>
                </View>
                <TouchableOpacity onPress={handleReset} style={styles.resetButton}>
                    <Ionicons name="refresh-outline" size={18} color={Colors.error} />
                    <Text style={styles.resetButtonText}>Reset</Text>
                </TouchableOpacity>
            </Animated.View>

            {/* Main Progress Card */}
            <Animated.View entering={ZoomIn.delay(200).springify()} style={styles.progressCard}>
                <FloatingElement duration={4000}>
                    <ProgressRing progress={completionPercent} size={160} strokeWidth={12} />
                </FloatingElement>
            </Animated.View>

            {/* Stats Row */}
            <View style={styles.statsRow}>
                <StatCard
                    icon="checkmark-done"
                    value={completedDays.length}
                    label="Done"
                    color={Colors.success}
                    delay={300}
                    illustration={<TargetIcon size={36} color={Colors.success} />}
                />
                <StatCard
                    icon="flame"
                    value={streak}
                    label="Streak"
                    color={Colors.accentPeach}
                    delay={400}
                    illustration={<FlameIllustration size={36} />}
                />
                <StatCard
                    icon="calendar"
                    value={30 - completedDays.length}
                    label="Left"
                    color={Colors.info}
                    delay={500}
                />
            </View>

            {/* Calendar */}
            <Animated.View entering={FadeInUp.delay(550).springify()}>
                <Text style={styles.sectionTitle}>30-Day Calendar</Text>
                <View style={styles.calendarCard}>
                    <View style={styles.calendar}>
                        {[0, 1, 2, 3, 4].map(rowIndex => (
                            <View key={rowIndex} style={styles.calendarRow}>
                                {[0, 1, 2, 3, 4, 5].map(colIndex => {
                                    const day = rowIndex * 6 + colIndex + 1;
                                    if (day > 30) return null;
                                    const completed = isDayCompleted(day);
                                    const workout = workoutPlan.find(w => w.day === day);
                                    return (
                                        <AnimatedTouchable
                                            key={day}
                                            entering={ZoomIn.delay(600 + day * 20)}
                                            style={[
                                                styles.dayCell,
                                                completed && styles.dayCellCompleted,
                                                workout?.isRestDay && !completed && styles.dayCellRest
                                            ]}
                                            onPress={() => toggleDayCompletion(day)}
                                            activeOpacity={0.7}
                                        >
                                            {completed ? (
                                                <Ionicons name="checkmark" size={14} color="#fff" />
                                            ) : (
                                                <Text style={[
                                                    styles.dayCellText,
                                                    workout?.isRestDay && styles.dayCellTextRest
                                                ]}>
                                                    {day}
                                                </Text>
                                            )}
                                        </AnimatedTouchable>
                                    );
                                })}
                            </View>
                        ))}
                    </View>
                </View>
            </Animated.View>

            {/* Completion Message */}
            {completionPercent >= 100 ? (
                <Animated.View entering={BounceIn.delay(900)} style={styles.congratsCard}>
                    <FloatingElement duration={3000}>
                        <TrophyIllustration size={80} />
                    </FloatingElement>
                    <Text style={styles.congratsTitle}>🎉 Amazing!</Text>
                    <Text style={styles.congratsText}>
                        You've completed the 30-day challenge!
                    </Text>
                </Animated.View>
            ) : completionPercent > 50 ? (
                <Animated.View entering={FadeInUp.delay(850).springify()} style={styles.motivationCard}>
                    <Text style={styles.motivationEmoji}>💪</Text>
                    <Text style={styles.motivationText}>
                        Halfway there! Keep pushing!
                    </Text>
                </Animated.View>
            ) : null}

            <View style={{ height: Spacing.xxl }} />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    content: {
        padding: Spacing.lg,
        paddingTop: 60,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.xl,
    },
    subtitle: {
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
    resetButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.sm,
        backgroundColor: Colors.card,
        borderRadius: BorderRadius.lg,
        borderWidth: 1,
        borderColor: Colors.error + '30',
    },
    resetButtonText: {
        color: Colors.error,
        fontSize: FontSizes.sm,
        fontWeight: '600',
    },
    progressCard: {
        backgroundColor: Colors.card,
        borderRadius: BorderRadius.xxl,
        padding: Spacing.xl,
        alignItems: 'center',
        marginBottom: Spacing.lg,
        ...Shadows.card,
    },
    progressRingContainer: {
        position: 'relative',
        justifyContent: 'center',
        alignItems: 'center',
    },
    progressRing: {
        transform: [{ rotate: '-90deg' }],
    },
    progressRingContent: {
        position: 'absolute',
        alignItems: 'center',
    },
    progressRingPercent: {
        color: Colors.text,
        fontSize: FontSizes.xxxl,
        fontWeight: '800',
    },
    progressRingLabel: {
        color: Colors.textMuted,
        fontSize: FontSizes.sm,
        marginTop: 2,
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: Spacing.xl,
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
    statIcon: {
        width: 40,
        height: 40,
        borderRadius: BorderRadius.full,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Spacing.xs,
    },
    statValue: {
        color: Colors.text,
        fontSize: FontSizes.xl,
        fontWeight: '700',
    },
    statLabel: {
        color: Colors.textMuted,
        fontSize: FontSizes.xs,
        marginTop: 2,
    },
    sectionTitle: {
        color: Colors.text,
        fontSize: FontSizes.lg,
        fontWeight: '700',
        marginBottom: Spacing.md,
    },
    calendarCard: {
        backgroundColor: Colors.card,
        borderRadius: BorderRadius.xl,
        padding: Spacing.md,
        marginBottom: Spacing.lg,
        ...Shadows.sm,
    },
    calendar: {
        gap: Spacing.sm,
    },
    calendarRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    dayCell: {
        width: CALENDAR_SIZE,
        height: CALENDAR_SIZE,
        borderRadius: BorderRadius.md,
        backgroundColor: Colors.backgroundTertiary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    dayCellCompleted: {
        backgroundColor: Colors.primary,
    },
    dayCellRest: {
        backgroundColor: Colors.accentBlue + '30',
    },
    dayCellText: {
        color: Colors.text,
        fontSize: FontSizes.sm,
        fontWeight: '600',
    },
    dayCellTextRest: {
        color: Colors.accentBlue,
    },
    motivationCard: {
        backgroundColor: Colors.card,
        borderRadius: BorderRadius.xl,
        padding: Spacing.lg,
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'center',
        gap: Spacing.sm,
        ...Shadows.sm,
    },
    motivationEmoji: {
        fontSize: 24,
    },
    motivationText: {
        color: Colors.text,
        fontSize: FontSizes.md,
        fontWeight: '600',
    },
    congratsCard: {
        backgroundColor: Colors.accentYellow + '20',
        borderRadius: BorderRadius.xl,
        padding: Spacing.xl,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Colors.accentYellow + '40',
    },
    congratsTitle: {
        color: Colors.text,
        fontSize: FontSizes.xl,
        fontWeight: '700',
        marginTop: Spacing.md,
        marginBottom: Spacing.xs,
    },
    congratsText: {
        color: Colors.textSecondary,
        fontSize: FontSizes.md,
        textAlign: 'center',
    },
});
