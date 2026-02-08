import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    SectionList
} from 'react-native';
import Animated, {
    FadeInUp,
    FadeInDown,
    FadeInLeft,
    FadeInRight,
    ZoomIn,
} from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { useWorkout } from '../../context/WorkoutContext';
import { Colors, Spacing, BorderRadius, FontSizes, Shadows } from '../../constants/theme';
import { getIntensityColor } from '../../data/workouts';
import Ionicons from '@expo/vector-icons/Ionicons';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export default function ScheduleScreen() {
    const { workoutPlan, isDayCompleted, setSelectedDay, currentDay } = useWorkout();
    const router = useRouter();

    const sections = [
        { title: 'Week 1', subtitle: 'Foundation', data: workoutPlan.filter(w => w.week === 1), weekNum: 1, color: Colors.beginner },
        { title: 'Week 2', subtitle: 'Building', data: workoutPlan.filter(w => w.week === 2), weekNum: 2, color: Colors.intermediate },
        { title: 'Week 3', subtitle: 'Advanced', data: workoutPlan.filter(w => w.week === 3), weekNum: 3, color: Colors.advanced },
        { title: 'Week 4', subtitle: 'Peak', data: workoutPlan.filter(w => w.week === 4), weekNum: 4, color: Colors.intense },
    ];

    const handleDayPress = (day) => {
        setSelectedDay(day);
        router.push('/');
    };

    const renderSectionHeader = ({ section }) => {
        const completedCount = section.data.filter(w => isDayCompleted(w.day)).length;
        return (
            <Animated.View
                entering={FadeInLeft.delay(section.weekNum * 80).springify()}
                style={styles.sectionHeader}
            >
                <View style={styles.sectionTitleRow}>
                    <View style={[styles.weekDot, { backgroundColor: section.color }]} />
                    <View>
                        <Text style={styles.sectionTitle}>{section.title}</Text>
                        <Text style={styles.sectionSubtitle}>{section.subtitle}</Text>
                    </View>
                </View>
                <View style={[styles.sectionBadge, { backgroundColor: section.color + '20' }]}>
                    <Text style={[styles.sectionBadgeText, { color: section.color }]}>
                        {completedCount}/{section.data.length}
                    </Text>
                </View>
            </Animated.View>
        );
    };

    const renderItem = ({ item: workout, index }) => {
        const completed = isDayCompleted(workout.day);
        const isCurrent = workout.day === currentDay;
        const delayBase = workout.week * 40 + index * 30;

        return (
            <AnimatedTouchable
                entering={FadeInRight.delay(delayBase).springify()}
                style={[
                    styles.dayCard,
                    completed && styles.dayCardCompleted,
                    isCurrent && styles.dayCardCurrent
                ]}
                onPress={() => handleDayPress(workout.day)}
                activeOpacity={0.7}
            >
                <View style={[
                    styles.dayNumber,
                    completed && styles.dayNumberCompleted,
                    isCurrent && !completed && styles.dayNumberCurrent
                ]}>
                    {completed ? (
                        <Ionicons name="checkmark" size={14} color="#fff" />
                    ) : (
                        <Text style={[
                            styles.dayNumberText,
                            isCurrent && styles.dayNumberTextCurrent
                        ]}>
                            {workout.day}
                        </Text>
                    )}
                </View>

                <View style={styles.dayInfo}>
                    <Text style={styles.dayTitle} numberOfLines={1}>{workout.title}</Text>
                    <View style={styles.dayMeta}>
                        <Text style={styles.dayDuration}>{workout.duration} min</Text>
                        {workout.isRestDay && (
                            <View style={styles.restPill}>
                                <Text style={styles.restPillText}>Rest</Text>
                            </View>
                        )}
                    </View>
                </View>

                {isCurrent && !completed ? (
                    <View style={styles.todayBadge}>
                        <Text style={styles.todayBadgeText}>NOW</Text>
                    </View>
                ) : (
                    <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
                )}
            </AnimatedTouchable>
        );
    };

    return (
        <View style={styles.container}>
            {/* Header */}
            <Animated.View entering={FadeInDown.delay(100).springify()} style={styles.header}>
                <Text style={styles.subtitle}>Your Plan</Text>
                <Text style={styles.title}>Schedule</Text>
            </Animated.View>

            <SectionList
                sections={sections}
                keyExtractor={(item) => item.day.toString()}
                renderSectionHeader={renderSectionHeader}
                renderItem={renderItem}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                stickySectionHeadersEnabled={false}
                ItemSeparatorComponent={() => <View style={styles.separator} />}
                SectionSeparatorComponent={() => <View style={styles.sectionSeparator} />}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    header: {
        paddingHorizontal: Spacing.lg,
        paddingTop: 60,
        paddingBottom: Spacing.lg,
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
    listContent: {
        paddingHorizontal: Spacing.lg,
        paddingBottom: Spacing.xxl,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: Spacing.md,
        backgroundColor: Colors.background,
    },
    sectionTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.sm,
    },
    weekDot: {
        width: 10,
        height: 10,
        borderRadius: BorderRadius.full,
    },
    sectionTitle: {
        color: Colors.text,
        fontSize: FontSizes.lg,
        fontWeight: '700',
    },
    sectionSubtitle: {
        color: Colors.textMuted,
        fontSize: FontSizes.xs,
    },
    sectionBadge: {
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.xs,
        borderRadius: BorderRadius.full,
    },
    sectionBadgeText: {
        fontSize: FontSizes.sm,
        fontWeight: '700',
    },
    dayCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.card,
        borderRadius: BorderRadius.xl,
        padding: Spacing.md,
        ...Shadows.sm,
    },
    dayCardCompleted: {
        backgroundColor: Colors.primary + '10',
        borderWidth: 1,
        borderColor: Colors.primary + '20',
    },
    dayCardCurrent: {
        borderWidth: 2,
        borderColor: Colors.primary,
    },
    dayNumber: {
        width: 32,
        height: 32,
        borderRadius: BorderRadius.full,
        backgroundColor: Colors.backgroundTertiary,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    dayNumberCompleted: {
        backgroundColor: Colors.primary,
    },
    dayNumberCurrent: {
        backgroundColor: Colors.primary,
    },
    dayNumberText: {
        color: Colors.text,
        fontSize: FontSizes.sm,
        fontWeight: '700',
    },
    dayNumberTextCurrent: {
        color: '#fff',
    },
    dayInfo: {
        flex: 1,
    },
    dayTitle: {
        color: Colors.text,
        fontSize: FontSizes.md,
        fontWeight: '600',
        marginBottom: 2,
    },
    dayMeta: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.sm,
    },
    dayDuration: {
        color: Colors.textMuted,
        fontSize: FontSizes.xs,
    },
    restPill: {
        backgroundColor: Colors.accentBlue + '30',
        paddingHorizontal: Spacing.sm,
        paddingVertical: 2,
        borderRadius: BorderRadius.full,
    },
    restPillText: {
        color: Colors.accentBlue,
        fontSize: 10,
        fontWeight: '600',
    },
    todayBadge: {
        backgroundColor: Colors.primary,
        paddingHorizontal: Spacing.sm,
        paddingVertical: 4,
        borderRadius: BorderRadius.sm,
    },
    todayBadgeText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: '700',
    },
    separator: {
        height: Spacing.sm,
    },
    sectionSeparator: {
        height: Spacing.md,
    },
});
