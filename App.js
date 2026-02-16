import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { Platform } from 'react-native';

// Import screens
import ProfileScreen from './screens/ProfileScreen';
import HomeScreen from './screens/HomeScreen';
import KitScreen from './screens/KitScreen';
import ResultsScreen from './screens/ResultsScreen';
import LearnScreen from './screens/LearnScreen';

const Tab = createBottomTabNavigator();

// Color scheme
const COLORS = {
  primary: '#8B7AB8',
  secondary: '#A8C9A3',
  accent: '#E8B4B8',
  background: '#F9F7F4',
  white: '#FFFFFF',
  text: '#2D3748',
  gray: '#A0AEC0',
};

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;

            if (route.name === 'Profile') {
              iconName = focused ? 'person' : 'person-outline';
            } else if (route.name === 'Home') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'Kit') {
              iconName = focused ? 'cube' : 'cube-outline';
            } else if (route.name === 'Results') {
              iconName = focused ? 'document-text' : 'document-text-outline';
            } else if (route.name === 'Learn') {
              iconName = focused ? 'book' : 'book-outline';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: COLORS.primary,
          tabBarInactiveTintColor: COLORS.gray,
          tabBarStyle: {
            backgroundColor: COLORS.white,
            borderTopWidth: 1,
            borderTopColor: '#E2E8F0',
            height: Platform.OS === 'ios' ? 88 : 65, // More space for iOS with notch
            paddingBottom: Platform.OS === 'ios' ? 24 : 8, // Safe area padding
            paddingTop: 8,
            position: 'absolute',
            elevation: 8,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: -2 },
            shadowOpacity: 0.1,
            shadowRadius: 8,
          },
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '600',
            marginBottom: Platform.OS === 'ios' ? 0 : 4,
          },
          headerStyle: {
            backgroundColor: COLORS.white,
            elevation: 0,
            shadowOpacity: 0,
            borderBottomWidth: 1,
            borderBottomColor: '#E2E8F0',
          },
          headerTintColor: COLORS.primary,
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 20,
            color: COLORS.text,
          },
          tabBarHideOnKeyboard: true, // Hide tab bar when keyboard is open
        })}
      >
        <Tab.Screen 
          name="Home" 
          component={HomeScreen}
          options={{ 
            title: 'HealthHer',
            headerShown: false // Custom header in HomeScreen
          }}
        />
        <Tab.Screen 
          name="Kit" 
          component={KitScreen}
          options={{ title: 'My Kit' }}
        />
        <Tab.Screen 
          name="Results" 
          component={ResultsScreen}
          options={{ title: 'Results' }}
        />
        <Tab.Screen 
          name="Learn" 
          component={LearnScreen}
          options={{ title: 'Learn' }}
        />
        <Tab.Screen 
          name="Profile" 
          component={ProfileScreen}
          options={{ title: 'Profile' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
