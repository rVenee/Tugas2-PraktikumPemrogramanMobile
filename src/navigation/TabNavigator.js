import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import SummaryScreen from '../screens/SummaryScreen';
import MeetingsScreen from '../screens/MeetingsScreen';
import ScheduleScreen from '../screens/ScheduleScreen';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Ringkasan') iconName = focused ? 'book' : 'book-outline';
          else if (route.name === 'Pertemuan') iconName = focused ? 'list' : 'list-outline';
          else if (route.name === 'Jadwal') iconName = focused ? 'calendar' : 'calendar-outline';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#C2A56D',
        tabBarInactiveTintColor: '#547A95',
        headerStyle: { backgroundColor: '#2C3947' },
        headerTintColor: '#E8EDF2',
        tabBarStyle: { backgroundColor: '#FFFFFF', borderTopColor: '#E8EDF2' }
      })}
    >
      <Tab.Screen name="Ringkasan" component={SummaryScreen} options={{ title: 'Ringkasan Matkul' }} />
      <Tab.Screen name="Pertemuan" component={MeetingsScreen} options={{ title: 'Daftar Pertemuan' }} />
      <Tab.Screen name="Jadwal" component={ScheduleScreen} options={{ title: 'Jadwal Mingguan' }} />
    </Tab.Navigator>
  );
}