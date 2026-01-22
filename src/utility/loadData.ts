import AsyncStorage from "@react-native-async-storage/async-storage";
import { UserRegistry } from "../model/UserRegistry";
import { BookingRegistry } from "../model/BookingRegistry";

export async function loadUsers(){
    try {
    const jsonValue = await AsyncStorage.getItem('UserRegistry');
    if (jsonValue != null) {
      const users = JSON.parse(jsonValue);
      UserRegistry.splice(0, UserRegistry.length, ...users); 
      console.log(UserRegistry);
      
    }
  } catch (error) {
    console.error('Failed to load users:', error);
  }
  }

export async function loadBookings(){
    try {
    const jsonValue = await AsyncStorage.getItem('BookingRegistry');
    if (jsonValue != null) {
      const bookings = JSON.parse(jsonValue);
      BookingRegistry.length = 0;
      bookings.forEach((b:any) => { 
        const bookingDate = new Date(b.date);
        BookingRegistry.push({
          ...b,
          date: new Date(bookingDate),
        status: new Date().getTime() > bookingDate.getTime()?'over':'upcoming' })
      });
      console.log(BookingRegistry);
      
    }
  } catch (error) {
    console.error('Failed to load bookings:', error);
  }
  }