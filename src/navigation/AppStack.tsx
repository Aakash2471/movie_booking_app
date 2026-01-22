import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import HomePage from '../screens/Homepage';
import AppTab, { AppTabParamList } from './AppTab';
import MovieDetailsPage from '../screens/MovieDetailsPage';
import UpcomingShows from '../screens/UpcomingShows';
import BookingHistoryPage from '../screens/BookingHistoryPage';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MovieProperties, ShowProperties } from '../model/data';
import { NavigatorScreenParams } from '@react-navigation/native';
import BookingPage from '../screens/BookingPage';
import BookingConfirmationPage from '../screens/BookingConfirmationPage';

export type AppStackParamList = {
 Tabs: NavigatorScreenParams<AppTabParamList>;
  MovieDetails: {
    movie : MovieProperties;
  };
  UpcomingShows : undefined;
  BookingHistory:undefined;
  BookingPage : { cinemaId: string; time: string ; timeSlot: string[], showList: ShowProperties[]};
  BookingConfirmation : { cinemaId: string; time: string ; showId: string, bookingArray: string[], date: Date, totalPrice: number};
};

const Stack = createNativeStackNavigator<AppStackParamList>();

const AppStack = () => {
  return (
    <Stack.Navigator initialRouteName='Tabs' screenOptions={{headerShown: false}}>
        <Stack.Screen name='Tabs' component={AppTab}/>
        <Stack.Screen name='MovieDetails' component={MovieDetailsPage}/>
        <Stack.Screen name='UpcomingShows' component={UpcomingShows}/>
        <Stack.Screen name='BookingHistory' component={BookingHistoryPage}/>
        <Stack.Screen name='BookingPage' component={BookingPage}/>
        <Stack.Screen name='BookingConfirmation' component={BookingConfirmationPage}/>
    </Stack.Navigator>
  )
}

export default AppStack;

const styles = StyleSheet.create({})