import { Alert, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { createContext, SetStateAction, useEffect, useState } from 'react'
import { Amphora, BadgeAlertIcon, CalendarDays, History, LogOut, Navigation } from 'lucide-react-native'
import { NavigationContainer } from '@react-navigation/native'
import AuthStack from './src/navigation/AuthStack'
import AppStack from './src/navigation/AppStack'
import { userProperties } from './src/model/UserRegistry'
import AsyncStorage from '@react-native-async-storage/async-storage'
import LoadingPage from './src/screens/LoadingPage'
import 'react-native-gesture-handler'
import { GestureHandlerRootView } from 'react-native-gesture-handler'

type CurrentUserContextType = {
  auth : AuthStateType
  setAuth: React.Dispatch<SetStateAction<AuthStateType>>,
}

type AuthStateType = {
  isLoggedIn : boolean,
  currentUser : userProperties
}

export const CurrentUserContext = createContext<CurrentUserContextType>({auth : {
    isLoggedIn:false , 
    currentUser:{
                  id:'',
                  name:'',
                  email:'',
                  password:'',
                  bookings:[] 
                }}, 
    setAuth:()=>{}});

const App = () => {
  const [loading,setLoading] = useState<boolean>(true)
  const [auth,setAuth] = useState<AuthStateType>({isLoggedIn:false , 
    currentUser:{
                  id:'',
                  name:'',
                  email:'',
                  password:'',
                  bookings:[] 
                }})

  useEffect(()=>{
    async function loadLoginStatus(){
      try{
        const lastAuthStatus= await AsyncStorage.getItem('auth');
        if(lastAuthStatus){
          setAuth(JSON.parse(lastAuthStatus))
        }
      }
      catch{
        Alert.alert('Error','Unable to fetch last login state')
      }
      setLoading(false);
    }

    loadLoginStatus();
  },[])


  useEffect(() => {
    if(loading) return;
    const saveLoginStatus= async () => {
        try {
            await AsyncStorage.setItem('auth', JSON.stringify(auth));
        } catch (error) {
            Alert.alert('Error','Failed to save user data !');
        }
    };
    saveLoginStatus();
}, [auth]);


  return (
    
    <GestureHandlerRootView style={{ flex: 1 }}>
      <CurrentUserContext.Provider value={{auth,setAuth}}>
      <NavigationContainer>
        {loading?<LoadingPage/>:(!auth.isLoggedIn ? <AuthStack/> : <AppStack/>)}
      </NavigationContainer>
    </CurrentUserContext.Provider>
    </GestureHandlerRootView>
  
  )
}

export default App

