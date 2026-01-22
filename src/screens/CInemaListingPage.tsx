import {
  BackHandler,
  Image,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useCallback, useEffect, useState } from 'react';
import Carousel from 'react-native-snap-carousel';
import { ChevronLeft, Film, Search } from 'lucide-react-native';
import { CinemaProperties, ShowList, ShowProperties } from '../model/data';
import { FlatList } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppStackParamList } from '../navigation/AppStack';
import { CompositeScreenProps, useFocusEffect } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { AppTabParamList } from '../navigation/AppTab';
import { SafeAreaView } from 'react-native-safe-area-context';
import { responsiveScale } from '../utility/responsiveScale';

type CinemaListingProps = CompositeScreenProps<
  BottomTabScreenProps<AppTabParamList, 'Shows'>,
  NativeStackScreenProps<AppStackParamList>
>;

const CinemaListingPage = ({ route, navigation }: CinemaListingProps) => {
  const [searchQuery, setSearchQuery] = useState<string>('');

  React.useEffect(() => {
    if (route.params?.search) {
      setSearchQuery(route.params.search);
    }
  }, [route.params]);

  const moviesWithCinemas = ShowList.movies.map(movie => {
    const cinemasPlaying = ShowList.cinemas
      .map(cinema => {
        const showsForMovie = cinema.shows.filter(
          show => show.movie === movie.id,
        );
        if (!showsForMovie.length) return null;
        const screens = Array.from(
          new Set(showsForMovie.map(s => s.screen)),
        ).map(screenNumber => ({
          screenNumber,
          shows: showsForMovie.filter(s => s.screen === screenNumber),
        }));
        return {
          cinemaId: cinema.id,
          cinemaName: cinema.name,
          location: cinema.location,
          screens,
        };
      })
      .filter(Boolean);

    return { ...movie, cinemas: cinemasPlaying };
  });

  const filteredMovies = moviesWithCinemas
    .map(movie => {
      const query = searchQuery.toLowerCase();
      const matchingCinemas = movie.cinemas.filter(
        cinema =>
          cinema!.cinemaName.toLowerCase().includes(query) ||
          cinema!.location.toLowerCase().includes(query),
      );
      const movieMatch = movie.name.toLowerCase().includes(query);
      if (movieMatch || matchingCinemas.length > 0) {
        return {
          ...movie,
          cinemas: movieMatch ? movie.cinemas : matchingCinemas,
        };
      }
      return null;
    })
    .filter(Boolean)
    console.log(route.params);
    console.log(searchQuery);
  
    return (
    <SafeAreaView style={styles.safeAreaContainer}>
      <View style={{ flexDirection: 'row' }}>
        {(searchQuery !== '' && route.params?.search) && (
          <TouchableOpacity
            style={{ alignSelf:'center' }}
            onPress={() => {
              setSearchQuery('');
              ShowList.movies.some(m => m.name==route.params?.search) ? navigation.pop() : navigation.goBack();
            }}
          >
            <ChevronLeft size={responsiveScale(35)} color="#00b3ffff" />
          </TouchableOpacity>
        )}
        <View
          style={
            (searchQuery !== '' && route.params?.search)
              ? [
                  styles.titleContainer,
                  { borderBottomLeftRadius: 200, borderTopLeftRadius: 90 },
                ]
              : styles.titleContainer
          }
        >
          {/* <Text style={styles.pageTitle}>SHOWS</Text> */}
        <View style={styles.searchBar}>
          <Search size={18} strokeWidth={2.25} color={'#6a96c6ff'} />
          <TextInput
            placeholder="Search movies, venues or locations"
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={'#6a96c6ff'}
            style={{ color: '#ffffff', fontSize: responsiveScale(10) }}
            numberOfLines={1}
          />
        </View>
        </View>
      </View>
      
      <FlatList
        data={
          filteredMovies
        }
        keyExtractor={item => item!.id}
        renderItem={({ item: movie }) => (
          <View style={{ marginVertical: 20,paddingHorizontal:15 }}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <View>
                <Text
                  style={{
                    fontSize: responsiveScale(16),
                    fontWeight: 'bold',
                    color: '#ffffffff',
                  }}
                >
                  {movie!.name}
                </Text>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    width:'100%'
                  }}
                >
                  
                  <Text
                    style={{
                      fontSize: responsiveScale(10),
                      fontWeight: '400',
                      color: '#ffffff',
                    }}
                  >
                    {movie!.language} | {movie!.genre}
                  </Text>
                  
                  <View
                    style={{
                      borderWidth: 1,
                      alignItems: 'center',
                      paddingHorizontal:5,
                      borderRadius: 3,
                      borderColor: '#ffffffff',
                    }}
                  >
                    <Text style={{ fontSize: responsiveScale(9), color: '#ffffffff' }}>
                      {movie!.certification}
                    </Text>
                  </View>
                </View>
              </View>
            </View>

            {movie!.cinemas.map(cinema => (
              <View
                key={cinema?.cinemaId}
                style={{
                  marginVertical: 10,
                  padding: 10,
                  backgroundColor: '#4d4d4d80',
                  borderRadius: 5,
                  borderWidth: 1,
                  borderColor: '#ffffffff',
                }}
              >
                <Text
                  style={{
                    fontSize: responsiveScale(13),
                    fontWeight: '600',
                    color: '#b4dcffff',
                  }}
                >
                  {cinema?.cinemaName}
                </Text>
                <Text style={{ color: '#b4dcffff', fontSize: responsiveScale(11) }}>
                  {cinema?.location}
                </Text>

                {cinema?.screens.map(screen => (
                  <View key={screen.screenNumber} style={{ marginTop: 5 }}>
                    <Text style={{fontSize:responsiveScale(10),color: '#b4dcffff' }}>
                      Screen {screen.screenNumber}
                    </Text>
                    <View
                      style={{
                        flexDirection: 'row',
                        flexWrap: 'wrap',
                        marginTop: 10,
                      }}
                    >
                      {screen.shows.map(show => (
                        <TouchableOpacity
                          key={show.id}
                          style={{
                            padding: 5,
                            marginRight: 8,
                            marginBottom: 8,
                            // backgroundColor: '#ffffffff',
                            borderColor: '#b4dcffff',
                            borderWidth: 1.5,
                            borderRadius: 6,
                          }}
                          onPress={() =>
                            navigation.navigate('BookingPage', {
                              cinemaId: cinema.cinemaId,
                              time: show.time,
                              timeSlot: screen.shows.map(s => s.time),
                              showList: screen.shows,
                            })
                          }
                        >
                          <Text
                            style={{ color: '#b4dcffff', fontWeight: '500', fontSize:responsiveScale(10) }}
                          >
                            {show.time}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </View>
                ))}
              </View>
            ))}
          </View>
        )}
        style={{ marginBottom: responsiveScale(30)}}
      />
    </SafeAreaView>
  );
};

export default CinemaListingPage;

const styles = StyleSheet.create({
  safeAreaContainer: {
    flex: 1,
    backgroundColor: '#001937ff',
  },
  searchBar: {
    backgroundColor: '#00405dff',
    borderWidth: 2,
    borderColor: '#6a96c6ff',
    borderRadius: 12,
    width: '70%',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    alignSelf: 'center',
  },
  titleContainer: {
    backgroundColor: '#00b3ffff',
    flex:1,
    paddingVertical: 25,
    borderBottomLeftRadius: 100,
  },
  pageTitle: {
    color: '#ffffffff',
    fontSize: 30,
    fontWeight: 'bold',
    alignSelf:'center'
  },
});
