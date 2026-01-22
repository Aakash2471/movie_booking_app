import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import HomePage from '../screens/Homepage'
import MovieListingPage from '../screens/MovieListingPage'
import CinemaListingPage from '../screens/CInemaListingPage'
import ProfilePage from '../screens/ProfilePage'
import { CircleUser, Clapperboard, House, icons, LucideIcon } from 'lucide-react-native'
import { responsiveScale } from '../utility/responsiveScale'

export type AppTabParamList = {
  Home: undefined;
  Shows: {movieId?: string, search?:string}|undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<AppTabParamList>();

const AppTab = () => {
  return (
<Tab.Navigator screenOptions={({route})=>({headerShown:false,
tabBarStyle:{
  backgroundColor:'#2b4551ff',
  height:responsiveScale(60),
  paddingTop:10,
  paddingBottom:10,
  position:'absolute',
  overflow:'hidden',
  borderTopLeftRadius:20,
  borderTopRightRadius:20,
},
// sceneContainerStyle: {
//   flex:1,
//   backgroundColor: 'rgb(0, 0, 0)',
// },
tabBarActiveTintColor: '#00b3ffff',
tabBarInactiveTintColor: '#b5b5b5ff',
// tabBarLabelStyle:{
//   fontSize:15
// },
tabBarIcon: ({ color, focused }) => {
  const TAB_ICONS: Record<string, LucideIcon> = {
  Home: House,
  Shows: Clapperboard,
  Profile: CircleUser,
}

     const IconComponent = TAB_ICONS[route.name];

  return (
    <IconComponent
      size={focused ? 26 : 24}
      color={color}
    />
  );
}
})}>
        <Tab.Screen name='Home' component={HomePage}/>
        <Tab.Screen name='Shows' component={CinemaListingPage}/>
        <Tab.Screen name='Profile' component={ProfilePage}/>
    </Tab.Navigator>
  )
}

export default AppTab

const styles = StyleSheet.create({})