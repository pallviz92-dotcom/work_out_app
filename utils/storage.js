import AsyncStorage from '@react-native-async-storage/async-storage';

const PROGRESS_KEY = '@workout_progress';
const STREAK_KEY = '@workout_streak';
const START_DATE_KEY = '@workout_start_date';

// Get all completed days
export const getCompletedDays = async () => {
    try {
        const data = await AsyncStorage.getItem(PROGRESS_KEY);
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error('Error getting completed days:', error);
        return [];
    }
};

// Mark a day as complete
export const markDayComplete = async (day) => {
    try {
        const completedDays = await getCompletedDays();
        if (!completedDays.includes(day)) {
            completedDays.push(day);
            await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify(completedDays));
        }
        await updateStreak();
        return completedDays;
    } catch (error) {
        console.error('Error marking day complete:', error);
        return [];
    }
};

// Unmark a day (toggle off)
export const unmarkDay = async (day) => {
    try {
        const completedDays = await getCompletedDays();
        const filtered = completedDays.filter(d => d !== day);
        await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify(filtered));
        return filtered;
    } catch (error) {
        console.error('Error unmarking day:', error);
        return [];
    }
};

// Get current streak
export const getStreak = async () => {
    try {
        const data = await AsyncStorage.getItem(STREAK_KEY);
        return data ? parseInt(data, 10) : 0;
    } catch (error) {
        console.error('Error getting streak:', error);
        return 0;
    }
};

// Update streak based on consecutive completed days
export const updateStreak = async () => {
    try {
        const completedDays = await getCompletedDays();
        if (completedDays.length === 0) {
            await AsyncStorage.setItem(STREAK_KEY, '0');
            return 0;
        }

        // Sort and count consecutive days from the end
        const sorted = [...completedDays].sort((a, b) => a - b);
        let streak = 1;

        for (let i = sorted.length - 1; i > 0; i--) {
            if (sorted[i] - sorted[i - 1] === 1) {
                streak++;
            } else {
                break;
            }
        }

        await AsyncStorage.setItem(STREAK_KEY, streak.toString());
        return streak;
    } catch (error) {
        console.error('Error updating streak:', error);
        return 0;
    }
};

// Get start date
export const getStartDate = async () => {
    try {
        const data = await AsyncStorage.getItem(START_DATE_KEY);
        return data ? new Date(data) : null;
    } catch (error) {
        console.error('Error getting start date:', error);
        return null;
    }
};

// Set start date (when user begins program)
export const setStartDate = async () => {
    try {
        const existing = await getStartDate();
        if (!existing) {
            const now = new Date().toISOString();
            await AsyncStorage.setItem(START_DATE_KEY, now);
            return new Date(now);
        }
        return existing;
    } catch (error) {
        console.error('Error setting start date:', error);
        return null;
    }
};

// Calculate current program day based on start date
export const getCurrentProgramDay = async () => {
    try {
        const startDate = await getStartDate();
        if (!startDate) return 1;

        const now = new Date();
        const diffTime = Math.abs(now - startDate);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        return Math.min(diffDays, 30);
    } catch (error) {
        console.error('Error calculating current day:', error);
        return 1;
    }
};

// Reset all progress
export const resetProgress = async () => {
    try {
        await AsyncStorage.multiRemove([PROGRESS_KEY, STREAK_KEY, START_DATE_KEY]);
        return true;
    } catch (error) {
        console.error('Error resetting progress:', error);
        return false;
    }
};

// Get completion percentage
export const getCompletionPercentage = async () => {
    try {
        const completedDays = await getCompletedDays();
        return Math.round((completedDays.length / 30) * 100);
    } catch (error) {
        console.error('Error calculating percentage:', error);
        return 0;
    }
};
