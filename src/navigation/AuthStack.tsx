import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import LoginPage from '../screens/LoginPage';
import SignUpPage from '../screens/SignUpPage'

export type AuthStackParamList = {
  Login: undefined;
  Signup: undefined;
};

const Stack = createNativeStackNavigator<AuthStackParamList>();

const AuthStack = () => {
  return (
    <Stack.Navigator initialRouteName='Login' screenOptions={{headerShown: false}}>
        <Stack.Screen name='Login' component={LoginPage}/>
        <Stack.Screen name='Signup' component={SignUpPage}/>
    </Stack.Navigator>
  )
}

export default AuthStack

const styles = StyleSheet.create({})