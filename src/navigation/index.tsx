import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import WelcomeScreen from '../screens/WelcomeScreen';
import SignUpScreen from '../screens/SignUpScreen';
import LoginScreen from '../screens/LoginScreen';
import AgeVerifyScreen from '../screens/AgeVerifyScreen';
import SportSelectScreen from '../screens/SportSelectScreen';
import HomeScreen from '../screens/HomeScreen';
import SportMenuScreen from '../screens/SportMenuScreen';
import RankedPlayScreen from '../screens/RankedPlayScreen';
import FindPartnerScreen from '../screens/FindPartnerScreen';
import SubmitScoreScreen from '../screens/SubmitScoreScreen';
import LeaderboardScreen from '../screens/LeaderboardScreen';
import { colors } from '../theme';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: colors.navy, borderTopColor: colors.mutedBlue },
        tabBarActiveTintColor: colors.teal,
        tabBarInactiveTintColor: colors.steel,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ tabBarLabel: 'Home', tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>🏠</Text> }}
      />
      <Tab.Screen
        name="Play"
        component={SportMenuScreen}
        options={{ tabBarLabel: 'Play', tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>🎾</Text> }}
      />
      <Tab.Screen
        name="Leaderboard"
        component={LeaderboardScreen}
        options={{ tabBarLabel: 'Rankings', tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>🏆</Text> }}
      />
    </Tab.Navigator>
  );
}

export default function Navigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Welcome"
        screenOptions={{
          headerShown: false,
          cardStyle: { backgroundColor: colors.navy }
        }}
      >
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="SignUp" component={SignUpScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="AgeVerify" component={AgeVerifyScreen} />
        <Stack.Screen name="SportSelect" component={SportSelectScreen} />
        <Stack.Screen name="Main" component={TabNavigator} />
        <Stack.Screen name="SportMenu" component={SportMenuScreen} />
        <Stack.Screen name="RankedPlay" component={RankedPlayScreen} />
        <Stack.Screen name="FindPartner" component={FindPartnerScreen} />
        <Stack.Screen name="SubmitScore" component={SubmitScoreScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
