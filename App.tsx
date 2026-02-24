import { registerRootComponent } from 'expo';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Provider } from 'react-redux';
import { store } from './src/store/store';
import AgendaScreen from './src/screens/AgendaScreen';
import CheckInScreen from './src/screens/CheckInScreen';
import MapScreen from './src/screens/MapScreen';
import ReportScreen from './src/screens/ReportScreen';

const Tab = createBottomTabNavigator();

function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            tabBarStyle: { backgroundColor: '#1F2937' },
            tabBarActiveTintColor: '#F59E0B',
            tabBarInactiveTintColor: '#9CA3AF',
            headerShown: false,
          }}
        >
          <Tab.Screen
            name="My Visits"
            component={AgendaScreen}
            options={{ tabBarLabel: '📅 Agenda' }}
          />
          <Tab.Screen
            name="Check In"
            component={CheckInScreen}
            options={{ tabBarLabel: '📍 Check In' }}
          />
          <Tab.Screen
            name="Map"
            component={MapScreen}
            options={{ tabBarLabel: '🗺️ Map' }}
          />
          <Tab.Screen
            name="Report"
            component={ReportScreen}
            options={{ tabBarLabel: '📋 Report' }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </Provider>
  );
}

registerRootComponent(App);