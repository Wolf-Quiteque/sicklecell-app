import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

// Import Screens
import OnboardingScreen from '../screens/auth/OnboardingScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import SignupScreen from '../screens/auth/SignupScreen';
import RoleSelectionScreen from '../screens/auth/RoleSelectionScreen';
import KidDashboardScreen from '../screens/kids/DashboardScreen';
import ParentDashboardScreen from '../screens/parents/DashboardScreen';
import CommunityDashboardScreen from '../screens/community/DashboardScreen';
import HealthTrackingScreen from '../screens/kids/HealthTrackingScreen';
import AchievementsScreen from '../screens/kids/AchievementsScreen';
import CommunityFeedScreen from '../screens/shared/CommunityFeedScreen';
import ChatScreen from '../screens/shared/ChatScreen';
import EmergencyHelpScreen from '../screens/shared/EmergencyHelpScreen';
import SettingsScreen from '../screens/shared/SettingsScreen';
import ProfileScreen from '../screens/shared/ProfileScreen';
import { Colors } from '../constants/Theme';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Tab Navigator for Kids
class KidTabNavigator extends React.Component {
  render() {
    return (
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;
            if (route.name === 'Dashboard') iconName = focused ? 'home' : 'home-outline';
            else if (route.name === 'Health') iconName = focused ? 'fitness' : 'fitness-outline';
            else if (route.name === 'Achievements') iconName = focused ? 'trophy' : 'trophy-outline';
            else if (route.name === 'Community') iconName = focused ? 'people' : 'people-outline';
            else if (route.name === 'Chat') iconName = focused ? 'chatbubbles' : 'chatbubbles-outline';
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: Colors.kidAccent,
          tabBarInactiveTintColor: Colors.textSecondary,
          tabBarStyle: {
            backgroundColor: Colors.surface,
            borderTopColor: Colors.border,
          },
          headerStyle: {
            backgroundColor: Colors.primary,
          },
          headerTintColor: Colors.surface,
        })}
      >
        <Tab.Screen name="Dashboard" component={KidDashboardScreen} />
        <Tab.Screen name="Health" component={HealthTrackingScreen} />
        <Tab.Screen name="Achievements" component={AchievementsScreen} />
        <Tab.Screen name="Community" component={CommunityFeedScreen} />
        <Tab.Screen name="Chat" component={ChatScreen} />
      </Tab.Navigator>
    );
  }
}

// Tab Navigator for Parents
const ParentTabNavigator = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      tabBarIcon: ({ focused, color, size }) => {
        let iconName;
        if (route.name === 'Dashboard') iconName = focused ? 'home' : 'home-outline';
        else if (route.name === 'Monitoring') iconName = focused ? 'eye' : 'eye-outline';
        else if (route.name === 'Community') iconName = focused ? 'people' : 'people-outline';
        else if (route.name === 'Resources') iconName = focused ? 'library' : 'library-outline';
        else if (route.name === 'Chat') iconName = focused ? 'chatbubbles' : 'chatbubbles-outline';
        return <Ionicons name={iconName} size={size} color={color} />;
      },
      tabBarActiveTintColor: Colors.parentAccent,
      tabBarInactiveTintColor: Colors.textSecondary,
    })}
  >
    <Tab.Screen name="Dashboard" component={ParentDashboardScreen} />
    <Tab.Screen name="Monitoring" component={HealthTrackingScreen} />
    <Tab.Screen name="Community" component={CommunityFeedScreen} />
    <Tab.Screen name="Resources" component={CommunityFeedScreen} />
    <Tab.Screen name="Chat" component={ChatScreen} />
  </Tab.Navigator>
);

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Onboarding">
        <Stack.Screen 
          name="Onboarding" 
          component={OnboardingScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="Login" 
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="Signup" 
          component={SignupScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="RoleSelection" 
          component={RoleSelectionScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="KidMain" 
          component={KidTabNavigator}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="ParentMain"
          component={ParentTabNavigator}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="CommunityDashboard"
          component={CommunityDashboardScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="EmergencyHelp"
          component={EmergencyHelpScreen}
          options={{
            title: 'Emergency Help',
            headerStyle: { backgroundColor: Colors.error },
            headerTintColor: Colors.surface,
          }}
        />
        <Stack.Screen name="Profile" component={ProfileScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
