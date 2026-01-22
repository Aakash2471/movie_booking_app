import { Alert,  Image,  StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useContext } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppStackParamList } from '../navigation/AppStack';
import { CurrentUserContext } from '../../App';
import { ShowList } from '../model/data';
import { BookingRegistry } from '../model/BookingRegistry';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ChevronLeft } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { responsiveScale } from '../utility/responsiveScale';

type BookingDetailProps = NativeStackScreenProps<AppStackParamList, 'BookingConfirmation'>;

const BookingConfirmationPage = ({ route, navigation }: BookingDetailProps) => {
  const { cinemaId, time, showId, bookingArray, date, totalPrice } = route.params;
  const {auth,setAuth} = useContext(CurrentUserContext);
  const uid = auth.currentUser.id;
  const mid =  ShowList.cinemas.find((cinema)=>cinema.id===cinemaId)!.shows.find((show)=>show.id===showId)!.movie
  const today = new Date();
  
  const normalizeDate = (d: Date) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const tryBooking = async () => {
          const id = 'bid'+ Math.floor(Math.random()*1000000).toString()
          BookingRegistry.push({
            booking_id:id,
            user_id:uid,
            movie_id: mid,
            cinema_id: cinemaId,
            show_id: showId,
            time:time,
            date:date,
            status: normalizeDate(date) >= normalizeDate(today)? 'upcoming': 'over',
            seats: [...bookingArray],
            amount:totalPrice
          });
          try{
              await AsyncStorage.setItem('BookingRegistry',JSON.stringify(BookingRegistry));
              Alert.alert(
            `Payment Successful !`,
            `Your seats ${bookingArray.join(', ')} have been booked successfully.`,
            [
              { text: 'OK', onPress: () => navigation.popToTop() }
            ]
          );
            }catch(error){
              Alert.alert('Error','Failed to save user data !')
            }
          console.log(BookingRegistry);
        }
    
  return (
    <SafeAreaView style={styles.safeAreaContainer}>
      <View style={{flexDirection:'row'}}>
          <TouchableOpacity style={{alignSelf:'center'}} 
          onPress={()=>{
            navigation.goBack()
          }}>
            <ChevronLeft size={responsiveScale(35)} color="#00b3ffff" />
          </TouchableOpacity>
      <View style={styles.headerContainer}>
        <Text style={styles.pageTitle}>Confirm Booking</Text>
      </View>
      </View>
      <View style={styles.detailsContainer}>
        <View style={{width:'65%'}}>
          <Text style={styles.detailText}><Text style={styles.bold}>Customer Name:</Text> {auth.currentUser.name}</Text>
          <Text style={styles.detailText}><Text style={styles.bold}>Movie:</Text> {ShowList.movies.find((movie)=>movie.id===mid)?.name}</Text>
          <Text style={styles.detailText}><Text style={styles.bold}>Cinema:</Text> {ShowList.cinemas.find((cinema)=>cinema.id===cinemaId)?.name}</Text>
          <Text style={styles.detailText}><Text style={styles.bold}>Screen:</Text> {ShowList.cinemas.find((cinema)=> cinema.id===cinemaId)?.shows.find((show)=>show.id===showId)?.screen}</Text>
          <Text style={styles.detailText}><Text style={styles.bold}>Date:</Text> {date.toDateString()}</Text>
          <Text style={styles.detailText}><Text style={styles.bold}>Time:</Text> {time}</Text>
          <Text style={styles.detailText}><Text style={styles.bold}>Seats:</Text> {bookingArray.join(', ')}</Text>
          <Text style={styles.detailText}><Text style={styles.bold}>Price:</Text> Rs. {totalPrice}</Text>
        </View>
        <View>
          <Image source={ShowList.movies.find((movie)=>movie.id===mid)?.poster} style={{aspectRatio:1, height:responsiveScale(110), opacity:0.8,margin:'auto'}} resizeMode='contain'/>
        </View>
      </View>

      <TouchableOpacity
        style={styles.confirmButton}
        onPress={tryBooking}
      >
        <Text style={styles.confirmButtonText}>Buy Tickets</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default BookingConfirmationPage;

const styles = StyleSheet.create({
  safeAreaContainer: {
    flex: 1,
    backgroundColor: '#001937ff',
  },
  headerContainer: {
    flex:1,
    height: responsiveScale(80),
    justifyContent:'center',
    backgroundColor: '#00b3ffff',
    borderBottomLeftRadius: 200,
    borderTopLeftRadius: 90
  },
  pageTitle: {
    fontSize: responsiveScale(21),
    alignSelf:'center',
    fontWeight: 'bold',
    color: '#ffffff',
  },
   detailsContainer: {
    marginHorizontal:10,
    backgroundColor: '#ffffffbf',
    padding: 20,
    borderRadius: 20,
    marginTop: 40,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems:'flex-start'
  },
  detailText: {
    fontSize: responsiveScale(11),
    marginVertical: 4,
    color:'#000000ff',
    fontWeight: '400',
  },
  bold: {
    fontWeight: 'bold',
  },
  confirmButton: {
    width: '60%',
    alignSelf:'center',
    backgroundColor: '#00b3ffff',
    padding: 15,
    borderRadius: 12,
    marginTop: 40,
    marginHorizontal:10,
  },
  confirmButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: responsiveScale(20),
    textAlign:'center'
  },
});
