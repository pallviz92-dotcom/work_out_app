import React, { createContext, useContext, useState, useEffect } from 'react';
import {
    getCompletedDays,
    markDayComplete,
    unmarkDay,
    getStreak,
    setStartDate,
    getCurrentProgramDay,
    getCompletionPercentage,
    resetProgress
} from '../utils/storage';
import { WORKOUT_PLAN, getWorkoutForDay } from '../data/workouts';

const WorkoutContext = createContext(null);

export function WorkoutProvider({ children }) {
    const [completedDays, setCompletedDays] = useState([]);
    const [currentDay, setCurrentDay] = useState(1);
    const [streak, setStreak] = useState(0);
    const [completionPercent, setCompletionPercent] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedDay, setSelectedDay] = useState(1);

    // Load initial data
    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        setIsLoading(true);
        try {
            await setStartDate(); // Initialize start date if not set
            const [completed, programDay, currentStreak, percent] = await Promise.all([
                getCompletedDays(),
                getCurrentProgramDay(),
                getStreak(),
                getCompletionPercentage()
            ]);

            setCompletedDays(completed);
            setCurrentDay(programDay);
            setSelectedDay(programDay);
            setStreak(currentStreak);
            setCompletionPercent(percent);
        } catch (error) {
            console.error('Error loading data:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const completeDay = async (day) => {
        const updated = await markDayComplete(day);
        setCompletedDays(updated);

        const [newStreak, newPercent] = await Promise.all([
            getStreak(),
            getCompletionPercentage()
        ]);
        setStreak(newStreak);
        setCompletionPercent(newPercent);
    };

    const uncompleteDay = async (day) => {
        const updated = await unmarkDay(day);
        setCompletedDays(updated);

        const [newStreak, newPercent] = await Promise.all([
            getStreak(),
            getCompletionPercentage()
        ]);
        setStreak(newStreak);
        setCompletionPercent(newPercent);
    };

    const toggleDayCompletion = async (day) => {
        if (completedDays.includes(day)) {
            await uncompleteDay(day);
        } else {
            await completeDay(day);
        }
    };

    const isDayCompleted = (day) => completedDays.includes(day);

    const getWorkout = (day) => getWorkoutForDay(day);

    const getTodayWorkout = () => getWorkoutForDay(currentDay);

    const getSelectedWorkout = () => getWorkoutForDay(selectedDay);

    const resetAllProgress = async () => {
        await resetProgress();
        await loadData();
    };

    const value = {
        // State
        completedDays,
        currentDay,
        selectedDay,
        streak,
        completionPercent,
        isLoading,
        workoutPlan: WORKOUT_PLAN,

        // Actions
        setSelectedDay,
        completeDay,
        uncompleteDay,
        toggleDayCompletion,
        isDayCompleted,
        getWorkout,
        getTodayWorkout,
        getSelectedWorkout,
        resetAllProgress,
        refreshData: loadData,
    };

    return (
        <WorkoutContext.Provider value={value}>
            {children}
        </WorkoutContext.Provider>
    );
}

export function useWorkout() {
    const context = useContext(WorkoutContext);
    if (!context) {
        throw new Error('useWorkout must be used within a WorkoutProvider');
    }
    return context;
}
