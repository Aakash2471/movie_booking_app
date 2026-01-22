import {
  Alert,
  Dimensions,
  FlatList,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useContext, useEffect } from 'react';
import { Info, Search, Star, ThumbsUp } from 'lucide-react-native';
import { CurrentUserContext } from '../../App';
import { MovieProperties, ShowList } from '../model/data';
import { NavigatorScreenParams, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppStackParamList } from '../navigation/AppStack';
import { AppTabParamList } from '../navigation/AppTab';
import Carousel from 'react-native-reanimated-carousel';
import { SafeAreaView } from 'react-native-safe-area-context';
import { responsiveScale } from '../utility/responsiveScale';
const { width: screenWidth } = Dimensions.get('window');

type HomeNav = NativeStackNavigationProp<
  AppStackParamList & {
    Tabs: NavigatorScreenParams<AppTabParamList>;
  }
>;

const HomePage = () => {
  const { auth, setAuth } = useContext(CurrentUserContext);
  const movies = ShowList.movies;
  const cinemas = ShowList.cinemas;
  const upcoming = ShowList.upcoming;
  const [searchQuery, setSearchQuery] = React.useState('');
  const navigation = useNavigation<HomeNav>();
  const { width } = Dimensions.get('window');

  function upcomingRender(item: MovieProperties) {
    return (
      <TouchableOpacity
        style={{ borderRadius: 8, overflow: 'hidden' }}
        onPress={() => navigation.push('MovieDetails', { movie: item })}
      >
        <Image
          source={item.cover}
          style={{ width: '100%', height: '100%', resizeMode: 'cover' }}
        />
        <View
          style={{
            ...StyleSheet.absoluteFillObject,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            padding: 10,
            justifyContent: 'flex-end',
          }}
        >
          <Text
            style={{ color: '#ffffffff', fontWeight: 'bold', fontSize: responsiveScale(16) }}
          >
            {item.name}
          </Text>
          <Text style={{ color: '#fff', fontSize: responsiveScale(10) }}>
            {item.language} {item.genre}
          </Text>
          <View
            style={{ flexDirection: 'row', alignItems: 'center', marginTop: 3 }}
          >
            <ThumbsUp size={responsiveScale(18)} color="#ffffff" />
            <Text style={{ color: '#fff', fontSize: responsiveScale(12), marginLeft: 5 }}>
              {' '}
              {item.imdb_rating}K
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  }
  //   const upcomingRender = ({ item }: { item: MovieProperties }) => {
  //   return (
  //     <TouchableOpacity
  //       style={{
  //         width: 220,
  //         height: 100,
  //         marginHorizontal: 15,
  //         borderRadius: 8,
  //         overflow: 'hidden',
  //       }}
  //       onPress={() => navigation.push('MovieDetails', { movie: item })}
  //     >
  //       {/* same content */}
  //     </TouchableOpacity>
  //   );
  // };

  function moviesRender(item: MovieProperties) {
    return (
      <TouchableOpacity
        style={{
          height: responsiveScale(220),
          width: responsiveScale(140),
          // margin: 10,
          borderRadius: 8,
          backgroundColor: '#00405dff',
        }}
        onPress={() => {
          navigation.navigate('MovieDetails', { movie: item });
        }}
      >
        <Image
          source={item.poster}
          style={{
            position: 'relative',
            width: '90%',
            height: '70%',
            marginHorizontal: 'auto',
            marginTop: 8,
            borderRadius: 8,
          }}
        />
        <View
          style={{
            flex: 1,
            backgroundColor: '#00000080',
            flexDirection: 'row',
            position: 'absolute',
            padding: 10,
            borderBottomEndRadius: 10,
            borderTopLeftRadius: 5,
            overflow: 'hidden',
          }}
        >
          <Star size={responsiveScale(16)} color="#ffc800ff" strokeWidth={2.5} />
          <Text style={{ color: 'white', fontWeight: '800' }}>
            {' '}
            {item.imdb_rating}
          </Text>
        </View>
        <View>
          <Text
            style={{
              marginHorizontal: 10,
              fontSize: responsiveScale(16),
              fontWeight: '700',
              color: '#c7f1ffff',
            }}
          >
            {item.name}
          </Text>
          <Text
            style={{ marginHorizontal: 10, fontSize: responsiveScale(10), color: '#ffffff' }}
          >
            {item.language} | {item.genre}
          </Text>
        </View>
      </TouchableOpacity>
    );
  }

  const handleSearch = () => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return;

    const matchedMovie = movies.find(movie =>
      movie.name.toLowerCase().includes(query),
    );
    if (matchedMovie) {
      setSearchQuery('');
      navigation.navigate('MovieDetails', { movie: matchedMovie });
      return;
    }

    const matchedCinema = cinemas.some(
      cinema =>
        cinema.name.toLowerCase().includes(query) ||
        cinema.location.toLowerCase().includes(query),
    );

    if (matchedCinema) {
      setSearchQuery('');
      navigation.navigate('Tabs', {
        screen: 'Shows',
        params: { search: query },
      });
      return;
    }

    Alert.alert('No results found', 'Try another movie, cinema, or location.');
  };

  // useEffect(()=>{
  //   Alert.alert('HEY  '+auth.currentUser.name.split(/[.\s]/)[0].toUpperCase()+'...','Welcome....')
  // },[])

  return (
    <SafeAreaView style={styles.safeAreaContainer}>
      <View style={styles.searchBarContainer}>
        <View style={styles.searchBar}>
          <Search size={18} strokeWidth={2.25} color={'#6a96c6ff'} />
          <TextInput
            placeholder="Search movies, venues or locations"
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={handleSearch}
            placeholderTextColor={'#6a96c6ff'}
            style={{ color: '#ffffffff', fontWeight: '400', fontSize: responsiveScale(10) }}
          />
        </View>
      </View>
        <Text
        style={{
          fontSize: responsiveScale(20),
          fontWeight: '900',
          color: '#00b3ffff',
          marginVertical: 10,
          textAlign: 'center',
        }}
      >
        Welcome {auth.currentUser.name.split(/[.\s]/)[0]}{' '}
      </Text>
      <View style={{ paddingHorizontal: 20, alignItems: 'center' }}>
        <Text
          style={{
            fontSize: responsiveScale(12),
            fontWeight: '500',
            color: '#ffffffff',
            textAlign: 'center',
          }}
        >
          COMING SOON IN CINEMAS
        </Text>
        
        {/* <FlatList
          data={upcoming}
          keyExtractor={(item: MovieProperties, index: number) => index.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            upcomingRender(item)
          )}/> */}
        <Carousel<MovieProperties>
          loop
          autoPlay
          autoPlayInterval={3000}
          width={responsiveScale(280)}
          height={responsiveScale(80)}
          data={upcoming}
          scrollAnimationDuration={800}
          renderItem={({ item }) => upcomingRender(item)}
          style={styles.carouselImage}
        />
      </View>
      
      <Text
        style={{
          fontSize: responsiveScale(16),
          fontWeight: '800',
          color: 'rgb(255, 255, 255)',
          textAlign: 'center',
          marginBottom:5,
        }}
      >
        RUNNING IN CINEMAS NOW
      </Text>
      <View 
      style={{flex:1, paddingBottom:60}}
      >
        <FlatList
          data={movies}
          keyExtractor={(item: MovieProperties, index: number) =>
            index.toString()
          }
          renderItem={({ item }) => moviesRender(item)}
          numColumns={2}
          // style={{ marginBottom: 65 }}
          columnWrapperStyle={{paddingBottom:10,justifyContent:'space-evenly'}}
          // contentContainerStyle={{paddingBottom:50}}
        />
      </View>
    </SafeAreaView>
  );
};

export default HomePage;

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
  searchBarContainer: {
    backgroundColor: '#00b3ffff',
    justifyContent: 'center',
    paddingVertical: 25,
    borderBottomLeftRadius: 100,
  },
  carouselImage: {
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 10,
  },
});
