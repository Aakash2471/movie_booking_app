import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useContext, useEffect, useState } from 'react';
import {
  Amphora,
  BadgeAlertIcon,
  CalendarDays,
  ChevronLeft,
  History,
  LogOut,
} from 'lucide-react-native';
import { loadBookings } from '../utility/loadData';
import { BookingProperties, BookingRegistry } from '../model/BookingRegistry';
import { CurrentUserContext } from '../../App';
import { ShowList } from '../model/data';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { responsiveScale } from '../utility/responsiveScale';

const UpcomingShows = () => {
  const navigation = useNavigation();

  const { auth, setAuth } = useContext(CurrentUserContext);
  const [upcoming, setUpcoming] = useState<BookingProperties[]>([]);
  useEffect(() => {
    const fetchUpcoming = async () => {
      await loadBookings();
      console.log('BookingRegistry:', BookingRegistry);

      const upcomingShows = BookingRegistry.filter(
        booking =>
          booking.user_id === auth.currentUser.id &&
          booking.status === 'upcoming',
      );
      setUpcoming(upcomingShows.sort((a,b) => a.date.getTime() - b.date.getTime()));
    };

    fetchUpcoming();
  }, []);

  return (
    <SafeAreaView style={styles.safeAreaContainer}>
      <View style={{ flexDirection: 'row' }}>
        <TouchableOpacity
          style={{ alignSelf: 'center', }}
          onPress={() => {
            navigation.goBack();
          }}
        >
          <ChevronLeft size={40} color="#00b3ffff" />
        </TouchableOpacity>
        <View style={styles.profileContainer}>
       
            
              <Text style={styles.pageTitle}>Upcoming Shows</Text>
           
          
        </View>
      </View>
      <View style={{ paddingBottom: 100, paddingHorizontal: 10 }}>
        <FlatList
          data={upcoming}
          keyExtractor={(item: BookingProperties) => item.booking_id}
          renderItem={({ item }) => {
            return (
              <View style={styles.detailsContainer}>
                <View style={{ width: '65%' }}>
                  <Text style={styles.detailText}>
                    <Text style={styles.bold}>Booking ID:</Text>{' '}
                    {item.booking_id}
                  </Text>
                  <Text style={styles.detailText}>
                    <Text style={styles.bold}>Movie:</Text>{' '}
                    {
                      ShowList.movies.find(movie => movie.id === item.movie_id)
                        ?.name
                    }
                  </Text>
                  <Text style={styles.detailText}>
                    <Text style={styles.bold}>Cinema:</Text>{' '}
                    {
                      ShowList.cinemas.find(
                        cinema => cinema.id === item.cinema_id,
                      )?.name
                    }
                  </Text>
                  <Text style={styles.detailText}>
                    <Text style={styles.bold}>Screen:</Text>{' '}
                    {
                      ShowList.cinemas
                        .find(cinema => cinema.id === item.cinema_id)
                        ?.shows.find(show => show.id === item.show_id)?.screen
                    }
                  </Text>
                  <Text style={styles.detailText}>
                    <Text style={styles.bold}>Date:</Text> {item.date.getDate()}
                    /{item.date.getMonth() + 1}/{item.date.getFullYear()}
                  </Text>
                  <Text style={styles.detailText}>
                    <Text style={styles.bold}>Time:</Text> {item.time}
                  </Text>
                  <Text style={styles.detailText}>
                    <Text style={styles.bold}>Seats:</Text>{' '}
                    {item.seats.join(', ')}
                  </Text>
                  <Text style={styles.detailText}>
                    <Text style={styles.bold}>Total Price:</Text> ₹{' '}
                    {item.amount}
                  </Text>
                </View>
                <View>
                  <Image
                    source={
                      ShowList.movies.find(movie => movie.id === item.movie_id)
                        ?.poster
                    }
                    style={{
                      aspectRatio: 1,
                      height: responsiveScale(110),
                      opacity: 0.8,
                      margin: 'auto'
                    }}
                    resizeMode="contain"
                  />
                </View>
              </View>
            );
          }}
        />
      </View>
    </SafeAreaView>
  );
};

export default UpcomingShows;

const styles = StyleSheet.create({
  safeAreaContainer: {
    flex: 1,
    //justifyContent:'center',
    // alignItems: 'center',
    backgroundColor: '#001937ff',
    // textAlign:'center',
  },
  profileContainer: {
    backgroundColor: '#00b3ffff',
    flex:1,
    // width:'100%',
    height: responsiveScale(80),
    justifyContent: 'center',
    // alignItems: 'center',
    borderBottomLeftRadius: 200,
    borderTopLeftRadius: 90,
    // paddingHorizontal: 20,
    marginBottom: 10,
  },
  pageTitle: {
    color: '#ffffffff',
    fontSize: responsiveScale(21),
    fontWeight: 'bold',
    alignSelf:'center'
  },
  detailsContainer: {
    // width: 400,
    backgroundColor: '#ffffffbf',
    padding: 20,
    // paddingHorizontal:50,
    borderRadius: 20,
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems:'flex-start'
  },
  detailText: {
    fontSize: responsiveScale(11),
    marginVertical: 4,
    color: '#001937',
    fontWeight: '400',
  },
  bold: {
    fontWeight: 'bold',
    color: '#001937',
  },
});
