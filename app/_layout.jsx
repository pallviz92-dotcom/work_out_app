import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { WorkoutProvider } from '../context/WorkoutContext';
import { Colors } from '../constants/theme';

export default function RootLayout() {
    return (
        <WorkoutProvider>
            <StatusBar style="light" />
            <Stack
                screenOptions={{
                    headerShown: false,
                    contentStyle: { backgroundColor: Colors.background },
                    animation: 'slide_from_right',
                }}
            >
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                <Stack.Screen
                    name="exercise/[id]"
                    options={{
                        presentation: 'modal',
                        animation: 'slide_from_bottom',
                    }}
                />
            </Stack>
        </WorkoutProvider>
    );
}
