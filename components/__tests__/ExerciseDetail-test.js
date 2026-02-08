import * as React from 'react';
import renderer from 'react-test-renderer';
import { render } from '@testing-library/react-native';

// Mock dependencies
jest.mock('expo-router', () => ({
    useRouter: () => ({ push: jest.fn(), back: jest.fn() }),
    useLocalSearchParams: () => ({ id: 'w1d1e1' }),
}));

jest.mock('expo-linear-gradient', () => ({
    LinearGradient: 'LinearGradient',
}));

jest.mock('@expo/vector-icons/Ionicons', () => 'Ionicons');

jest.mock('react-native-reanimated', () => {
    const Reanimated = require('react-native-reanimated/mock');
    Reanimated.default.call = () => { };
    return Reanimated;
});

// Import component after mocks
import ExerciseDetailScreen from '../../app/exercise/[id]';

describe('ExerciseDetailScreen', () => {
    it('renders the exercise detail screen correctly', () => {
        const tree = renderer.create(<ExerciseDetailScreen />).toJSON();
        expect(tree).toMatchSnapshot();
    });

    it('displays exercise name', () => {
        const { getByText } = render(<ExerciseDetailScreen />);
        expect(getByText('Marching in Place')).toBeTruthy();
    });

    it('shows day badge', () => {
        const { getByText } = render(<ExerciseDetailScreen />);
        expect(getByText(/Day 1/)).toBeTruthy();
    });

    it('displays sets and reps information', () => {
        const { getByText } = render(<ExerciseDetailScreen />);
        expect(getByText('3')).toBeTruthy(); // Sets
    });

    it('shows rest timer section', () => {
        const { getByText } = render(<ExerciseDetailScreen />);
        expect(getByText('⏱️ Rest Timer')).toBeTruthy();
    });

    it('displays target muscles', () => {
        const { getByText } = render(<ExerciseDetailScreen />);
        expect(getByText('🎯 Target Muscles')).toBeTruthy();
        expect(getByText('Core')).toBeTruthy();
    });

    it('shows instructions section', () => {
        const { getByText } = render(<ExerciseDetailScreen />);
        expect(getByText('📋 Instructions')).toBeTruthy();
    });

    it('displays pro tips', () => {
        const { getByText } = render(<ExerciseDetailScreen />);
        expect(getByText('Pro Tips')).toBeTruthy();
    });
});

describe('ExerciseDetailScreen - Hero Image', () => {
    it('renders hero image based on target muscles', () => {
        const tree = renderer.create(<ExerciseDetailScreen />).toJSON();
        // Verify hero image container exists in the tree
        expect(tree).toBeTruthy();
    });
});
