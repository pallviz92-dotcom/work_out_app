import * as React from 'react';
import renderer from 'react-test-renderer';
import { render } from '@testing-library/react-native';

// Mock dependencies
jest.mock('expo-router', () => ({
    useRouter: () => ({ push: jest.fn() }),
}));

jest.mock('@expo/vector-icons/Ionicons', () => 'Ionicons');

jest.mock('../../context/WorkoutContext', () => ({
    useWorkout: () => ({
        completedDays: [1, 2, 3],
        streak: 3,
        completionPercent: 10,
        toggleDayCompletion: jest.fn(),
        isDayCompleted: (day) => day <= 3,
        workoutPlan: [
            { day: 1, week: 1, title: 'Foundation', isRestDay: false },
            { day: 2, week: 1, title: 'Core', isRestDay: false },
            { day: 3, week: 1, title: 'Active Recovery', isRestDay: false },
            { day: 7, week: 1, title: 'Rest Day', isRestDay: true },
        ],
        resetAllProgress: jest.fn(),
    }),
}));

jest.mock('react-native-reanimated', () => {
    const Reanimated = require('react-native-reanimated/mock');
    Reanimated.default.call = () => { };
    return Reanimated;
});

import ProgressScreen from '../../app/(tabs)/progress';

describe('ProgressScreen', () => {
    it('renders progress screen correctly', () => {
        const tree = renderer.create(<ProgressScreen />).toJSON();
        expect(tree).toMatchSnapshot();
    });

    it('displays progress title', () => {
        const { getByText } = render(<ProgressScreen />);
        expect(getByText('Progress')).toBeTruthy();
    });

    it('shows completion percentage', () => {
        const { getByText } = render(<ProgressScreen />);
        expect(getByText('10%')).toBeTruthy();
    });

    it('displays completed days count', () => {
        const { getByText } = render(<ProgressScreen />);
        expect(getByText('3')).toBeTruthy(); // 3 completed days
    });

    it('shows streak count', () => {
        const { getByText } = render(<ProgressScreen />);
        expect(getByText('3')).toBeTruthy(); // Streak of 3
    });

    it('displays 30-day calendar', () => {
        const { getByText } = render(<ProgressScreen />);
        expect(getByText('30-Day Calendar')).toBeTruthy();
    });

    it('shows reset button', () => {
        const { getByText } = render(<ProgressScreen />);
        expect(getByText('Reset')).toBeTruthy();
    });
});
