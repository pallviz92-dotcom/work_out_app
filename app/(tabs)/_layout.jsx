import { Tabs } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { Colors, Shadows, BorderRadius } from '../../constants/theme';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: Colors.primary,
                tabBarInactiveTintColor: Colors.textMuted,
                tabBarStyle: styles.tabBar,
                tabBarLabelStyle: styles.tabBarLabel,
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Today',
                    tabBarIcon: ({ color, focused }) => (
                        <View style={focused && styles.activeIconContainer}>
                            <Ionicons name={focused ? 'fitness' : 'fitness-outline'} size={22} color={color} />
                        </View>
                    ),
                }}
            />
            <Tabs.Screen
                name="progress"
                options={{
                    title: 'Progress',
                    tabBarIcon: ({ color, focused }) => (
                        <View style={focused && styles.activeIconContainer}>
                            <Ionicons name={focused ? 'stats-chart' : 'stats-chart-outline'} size={22} color={color} />
                        </View>
                    ),
                }}
            />
            <Tabs.Screen
                name="schedule"
                options={{
                    title: 'Schedule',
                    tabBarIcon: ({ color, focused }) => (
                        <View style={focused && styles.activeIconContainer}>
                            <Ionicons name={focused ? 'calendar' : 'calendar-outline'} size={22} color={color} />
                        </View>
                    ),
                }}
            />
        </Tabs>
    );
}

const styles = StyleSheet.create({
    tabBar: {
        backgroundColor: Colors.card,
        borderTopWidth: 0,
        paddingTop: 8,
        paddingBottom: 8,
        height: 65,
        ...Shadows.md,
    },
    tabBarLabel: {
        fontSize: 11,
        fontWeight: '600',
        marginTop: 4,
    },
    activeIconContainer: {
        backgroundColor: Colors.primary + '20',
        borderRadius: BorderRadius.lg,
        padding: 6,
        marginTop: -2,
    },
});
