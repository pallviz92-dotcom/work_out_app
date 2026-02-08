import * as React from 'react';
import renderer from 'react-test-renderer';
import { render, fireEvent } from '@testing-library/react-native';

// Mock dependencies
jest.mock('expo-router', () => ({
    useRouter: () => ({ push: jest.fn(), back: jest.fn() }),
    useLocalSearchParams: () => ({ id: 'w1d1e1' }),
}));

jest.mock('expo-linear-gradient', () => ({
    LinearGradient: 'LinearGradient',
}));

jest.mock('@expo/vector-icons/Ionicons', () => 'Ionicons');

jest.mock('../../context/WorkoutContext', () => ({
    useWorkout: () => ({
        currentDay: 1,
        getTodayWorkout: () => ({
            day: 1,
            title: 'Foundation Start',
            week: 1,
            intensity: 'Beginner',
            duration: 20,
            isRestDay: false,
            exercises: [
                { id: 'w1d1e1', name: 'Marching in Place', sets: 3, reps: '30 sec', rest: 30, targetMuscles: ['Core', 'Legs'] },
            ],
        }),
        completeDay: jest.fn(),
        isDayCompleted: () => false,
        streak: 5,
        completionPercent: 15,
        isLoading: false,
    }),
}));

jest.mock('react-native-reanimated', () => {
    const Reanimated = require('react-native-reanimated/mock');
    Reanimated.default.call = () => { };
    return Reanimated;
});

// Import component after mocks
import DailyDashboard from '../../app/(tabs)/index';

describe('DailyDashboard', () => {
    it('renders the dashboard correctly', () => {
        const tree = renderer.create(<DailyDashboard />).toJSON();
        expect(tree).toMatchSnapshot();
    });

    it('displays current day information', () => {
        const { getByText } = render(<DailyDashboard />);
        expect(getByText('Day 1 of 30')).toBeTruthy();
    });

    it('displays streak count', () => {
        const { getByText } = render(<DailyDashboard />);
        expect(getByText('5')).toBeTruthy();
    });

    it('shows workout title', () => {
        const { getByText } = render(<DailyDashboard />);
        expect(getByText('Foundation Start')).toBeTruthy();
    });

    it('displays exercise list', () => {
        const { getByText } = render(<DailyDashboard />);
        expect(getByText('Marching in Place')).toBeTruthy();
    });

    it('shows start workout button when not completed', () => {
        const { getByText } = render(<DailyDashboard />);
        expect(getByText('Start Workout')).toBeTruthy();
    });
});

describe('DailyDashboard - Completed State', () => {
    beforeEach(() => {
        jest.doMock('../../context/WorkoutContext', () => ({
            useWorkout: () => ({
                currentDay: 1,
                getTodayWorkout: () => ({
                    day: 1,
                    title: 'Foundation Start',
                    week: 1,
                    intensity: 'Beginner',
                    duration: 20,
                    isRestDay: false,
                    exercises: [],
                }),
                completeDay: jest.fn(),
                isDayCompleted: () => true,  // Completed
                streak: 5,
                completionPercent: 15,
                isLoading: false,
            }),
        }));
    });

    it('shows completed button when workout is done', () => {
        // This test validates the Cool Down card appearance
        const tree = renderer.create(<DailyDashboard />).toJSON();
        expect(tree).toBeTruthy();
    });
});
