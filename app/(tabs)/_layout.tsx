import { FontAwesome } from '@expo/vector-icons';
import { Link, Tabs } from 'expo-router';
import { Pressable, useColorScheme, Text, View } from 'react-native';
import { SimpleLineIcons } from '@expo/vector-icons';
import { useState, useEffect} from 'react';

import Colors from '../../constants/Colors';
import { color } from 'react-native-elements/dist/helpers';

function TabBarIcon(props: {
  name: React.ComponentProps<typeof FontAwesome>['name'];
  color: string;
  size: number;
  focused: boolean;
}) {
  const { color, size, focused, ...otherProps } = props;
  const iconColor = focused ? 'rgba(249, 19, 147, 0.7)' : color;
  const iconSize = focused ? size + 7 : size;


  return <FontAwesome size={iconSize} style={{ marginBottom: -3 }} color={iconColor} {...otherProps} />;
}

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const [colorx, setColor] = useState('red');
  useEffect(() => {
    const intervalId = setInterval(() => {
      setColor((prevColor) => (prevColor === 'red' ? 'rgb(63, 255, 128)' : 'red'));
    }, 2000);

    return () => clearInterval(intervalId);
  }, []);
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Pesan',
          headerShown: false,
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon name="home" color={color} size={28} focused={focused} />
          ),
          tabBarLabel: ({ focused }) => (
            <Text style={{ color: focused ? 'rgba(249, 19, 147, 0.7)' : 'black', fontSize:  12 }}>Home</Text>
          ),
        }}
      />
      <Tabs.Screen
        name="two"
        options={{
          title: 'Home',
          headerShown: false,
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon name="rocket" color={color} size={28} focused={focused} />
          ),
          tabBarLabel: ({ focused }) => (
            <Text style={{ color: focused ? 'rgba(249, 19, 147, 0.7)' : 'black', fontSize: 12 }}>Jelajah</Text>
          ),
        }}
      />
      <Tabs.Screen
        name="three"
        options={{
          headerShown: true,
          headerTitle: 'Pesan',
          headerTitleAlign: 'center',
          tabBarIcon: ({ color, focused }) => (
            <View style={{ position: 'relative' }}>
            <TabBarIcon name="envelope" color={color} size={24} focused={focused} />
            {!focused && (
                <View
                  style={{
                    position: 'absolute',
                    top: 0,
                    right: -4,
                    backgroundColor: 'red' ,
                    width: 10,
                    height: 10,
                    borderRadius: 10,
                  }}
                />
            )}
            </View>
          ),
          tabBarLabel: ({ focused }) => (
            <Text style={{ color: focused ? 'rgba(249, 19, 147, 0.7)' : 'black', fontSize: 12 }}>Pesan</Text>
          ),
        }}
      />
    </Tabs>
  );
}
