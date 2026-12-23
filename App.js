import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider, SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import DemoBanner from './components/DemoBanner';

// Import screens
import HomeScreen from './screens/HomeScreen';
import KitScreen from './screens/KitScreen';
import LearnScreen from './screens/LearnScreen';
import ProfileScreen from './screens/ProfileScreen';
import ResultsScreen from './screens/ResultsScreen';

const Tab = createBottomTabNavigator();

const COLORS = {
  primary: '#9B7BB3',
  secondary: '#A8C9A3',
  accent: '#E8B4B8',
  background: '#F9F7F4',
  white: '#FFFFFF',
  text: '#2D3748',
  gray: '#A0AEC0',
};

function AppNavigator() {
  const insets = useSafeAreaInsets();
  // Respect la barre de navigation système (boutons ou gestes Android/iOS)
  const bottomPadding = insets.bottom > 0 ? insets.bottom : 8;

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;

            if (route.name === 'Profile') {
              iconName = focused ? 'person' : 'person-outline';
            } else if (route.name === 'Flora - H') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'My Kit') {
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
            paddingTop: 6,
            paddingBottom: bottomPadding,
            height: 56 + bottomPadding,
            elevation: 8,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: -2 },
            shadowOpacity: 0.1,
            shadowRadius: 8,
          },
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '600',
            marginTop: 2,
          },
          headerStyle: {
            backgroundColor: '#9B7BB3',
            elevation: 0,
            shadowOpacity: 0,
          },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 20,
            color: '#FFFFFF',
          },
          tabBarHideOnKeyboard: true,
        })}
      >
        <Tab.Screen
          name="Flora - H"
          component={HomeScreen}
          options={{ title: 'Flora - H', tabBarLabel: 'Home' }}
        />
        <Tab.Screen
          name="My Kit"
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

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.primary }} edges={['top']}>
        <DemoBanner />
        <AppNavigator />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
