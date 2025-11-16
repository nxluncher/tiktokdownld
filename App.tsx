import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {StatusBar} from 'react-native';

// Screens
import DownloadScreen from './src/screens/DownloadScreen';
import TrendingScreen from './src/screens/TrendingScreen';
import AnalyticsScreen from './src/screens/AnalyticsScreen';
import SavedScreen from './src/screens/SavedScreen';
import HashtagScreen from './src/screens/HashtagScreen';

const Tab = createBottomTabNavigator();

const App = () => {
  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            tabBarActiveTintColor: '#FF0050',
            tabBarInactiveTintColor: '#888',
            tabBarStyle: {
              backgroundColor: '#000000',
              borderTopColor: '#1a1a1a',
              height: 60,
              paddingBottom: 8,
              paddingTop: 8,
            },
            headerStyle: {
              backgroundColor: '#000000',
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}>
          <Tab.Screen
            name="İndir"
            component={DownloadScreen}
            options={{
              tabBarIcon: ({color, size}) => (
                <Icon name="download" color={color} size={size} />
              ),
            }}
          />
          <Tab.Screen
            name="Trendler"
            component={TrendingScreen}
            options={{
              tabBarIcon: ({color, size}) => (
                <Icon name="fire" color={color} size={size} />
              ),
            }}
          />
          <Tab.Screen
            name="Analitik"
            component={AnalyticsScreen}
            options={{
              tabBarIcon: ({color, size}) => (
                <Icon name="chart-line" color={color} size={size} />
              ),
            }}
          />
          <Tab.Screen
            name="Kaydedilenler"
            component={SavedScreen}
            options={{
              tabBarIcon: ({color, size}) => (
                <Icon name="folder-multiple" color={color} size={size} />
              ),
            }}
          />
          <Tab.Screen
            name="Hashtag"
            component={HashtagScreen}
            options={{
              tabBarIcon: ({color, size}) => (
                <Icon name="pound" color={color} size={size} />
              ),
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </>
  );
};

export default App;
