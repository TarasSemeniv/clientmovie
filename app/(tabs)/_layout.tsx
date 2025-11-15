import { Tabs } from "expo-router";
import {Ionicons} from '@expo/vector-icons'

export default function Layout() {
  return <Tabs screenOptions={{
    tabBarItemStyle: {
      width: '100%',
      height: '100%',
      justifyContent: 'center',
    },
    tabBarStyle: {
      backgroundColor: '#000'
      
    },
    
  }}>
    <Tabs.Screen name="index" options={{ title: "Home", headerShown: false,
       tabBarIcon: ({ color, size}) => <Ionicons name="home" size={size} color={color}/>}}/>
    <Tabs.Screen name="search" options={{ title: "Search", headerShown: false,
       tabBarIcon: ({ color, size}) => <Ionicons name="search" size={size} color={color}/>}} />
    <Tabs.Screen name="saved" options={{ title: "Saved", headerShown: false,
       tabBarIcon: ({ color, size}) => <Ionicons name="bookmark" size={size} color={color}/>}} />
    <Tabs.Screen name="movie/[id]"  options={{ title: "id", headerShown: false, href: null}} />
  </Tabs>
}
