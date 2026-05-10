import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useAuthStore } from '../store/authStore';
import LoadingSpinner from '../components/LoadingSpinner';
import { useEffect } from 'react';
import { Icon } from 'react-native-paper';

import LoginScreen from '../screens/auth/LoginScreen';
import HomeScreen from '../screens/home/HomeScreen';
import BookSearchScreen from '../screens/books/BookSearchScreen';
import BookDetailScreen from '../screens/books/BookDetailScreen';
import BorrowHistoryScreen from '../screens/borrow/BorrowHistoryScreen';
import ReservationScreen from '../screens/reservation/ReservationScreen';
import NotificationScreen from '../screens/notifications/NotificationScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import SettingsScreen from '../screens/settings/SettingsScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const TabIcon = ({ name, color, size }) => (
  <Icon source={name} size={size || 24} color={color} />
);

const MainTabs = () => (
  <Tab.Navigator
    screenOptions={{
      tabBarActiveTintColor: '#1E40AF',
      tabBarInactiveTintColor: '#999',
      tabBarStyle: { height: 60, paddingBottom: 8, paddingTop: 4 },
      headerShown: false,
    }}
  >
    <Tab.Screen
      name="HomeTab"
      component={HomeScreen}
      options={{
        tabBarLabel: '首页',
        tabBarIcon: ({ color, size }) => <TabIcon name="home" color={color} size={size} />,
      }}
    />
    <Tab.Screen
      name="BookSearch"
      component={BookSearchScreen}
      options={{
        tabBarLabel: '检索',
        tabBarIcon: ({ color, size }) => <TabIcon name="magnify" color={color} size={size} />,
      }}
    />
    <Tab.Screen
      name="Notifications"
      component={NotificationScreen}
      options={{
        tabBarLabel: '消息',
        tabBarIcon: ({ color, size }) => <TabIcon name="bell" color={color} size={size} />,
      }}
    />
    <Tab.Screen
      name="Profile"
      component={ProfileScreen}
      options={{
        tabBarLabel: '我的',
        tabBarIcon: ({ color, size }) => <TabIcon name="account" color={color} size={size} />,
      }}
    />
  </Tab.Navigator>
);

const AppNavigator = () => {
  const { isLoggedIn, isLoading, loadStoredAuth } = useAuthStore();

  useEffect(() => {
    loadStoredAuth();
  }, []);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#1E40AF' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        {isLoggedIn ? (
          <>
            <Stack.Screen
              name="Main"
              component={MainTabs}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="BookDetail"
              component={BookDetailScreen}
              options={{ title: '图书详情' }}
            />
            <Stack.Screen
              name="BorrowHistory"
              component={BorrowHistoryScreen}
              options={{ title: '借阅历史' }}
            />
            <Stack.Screen
              name="Reservations"
              component={ReservationScreen}
              options={{ title: '我的预约' }}
            />
            <Stack.Screen
              name="Settings"
              component={SettingsScreen}
              options={{ title: '设置' }}
            />
          </>
        ) : (
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{ headerShown: false }}
          />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
