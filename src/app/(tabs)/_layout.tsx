// ============================================
// IRONYARD - Tab Navigation Layout
// ============================================

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useColorScheme, Platform } from 'react-native';
import { Ionicons } from '@/components/ui';
import { useTheme } from '@/hooks/useTheme';
import HomeScreen from './index';
import FleetScreen from './fleet';
import JobsScreen from './jobs';
import ProfileScreen from './profile';

const Tab = createBottomTabNavigator();

type TabName = 'index' | 'fleet' | 'jobs' | 'profile';

interface TabConfig {
  name: TabName;
  label: string;
  icon: string;
  activeIcon: string;
  component: React.ComponentType<any>;
}

const TABS: TabConfig[] = [
  { name: 'index', label: 'HOME', icon: 'home-outline', activeIcon: 'home', component: HomeScreen },
  { name: 'fleet', label: 'FLEET', icon: 'grid-outline', activeIcon: 'grid', component: FleetScreen },
  { name: 'jobs', label: 'JOBS', icon: 'briefcase-outline', activeIcon: 'briefcase', component: JobsScreen },
  { name: 'profile', label: 'PROFILE', icon: 'person-outline', activeIcon: 'person', component: ProfileScreen },
];

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const { colors } = useTheme();

  const activeColor = colors.primary;
  const inactiveColor = colors.mutedForeground;

  return (
    <Tab.Navigator
      screenOptions={({ route }) => {
        const tabConfig = TABS.find((t) => t.name === route.name);
        const activeIcon = tabConfig?.activeIcon || tabConfig?.icon;
        return {
          tabBarIcon: ({ focused, color, size }) => (
            <Ionicons
              name={(focused ? activeIcon : (tabConfig?.icon || '')) as any}
              size={size}
              color={color}
              style={{ marginBottom: -4 }}
            />
          ),
          tabBarActiveTintColor: activeColor,
          tabBarInactiveTintColor: inactiveColor,
          tabBarLabelStyle: {
            fontFamily: 'JetBrainsMono-Medium',
            fontSize: 10,
            textTransform: 'uppercase',
            letterSpacing: 0.5,
          },
          tabBarStyle: Platform.OS === 'web' ? { display: 'none' } : {
            backgroundColor: colors.background,
            borderTopWidth: 1,
            borderTopColor: colors.border,
            paddingBottom: 8,
            height: 88,
          },
          headerShown: false,
        };
      }}
    >
      {TABS.map((tab) => (
        <Tab.Screen key={tab.name} name={tab.name} options={{ title: tab.label }} component={tab.component} />
      ))}
    </Tab.Navigator>
  );
}