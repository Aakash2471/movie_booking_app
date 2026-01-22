import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React from 'react'
import Carousel from 'react-native-snap-carousel'
import { MovieProperties } from '../model/data'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { AppStackParamList } from '../navigation/AppStack'
import { FlatList } from 'react-native'
import { ChevronLeft } from 'lucide-react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { responsiveScale } from '../utility/responsiveScale'

type MovieDetailsProps = NativeStackScreenProps<AppStackParamList,'MovieDetails'>

const MovieDetailsPage = ({route,navigation}:MovieDetailsProps) => {

  const {movie} = route.params

  const getYouTubeId = (url: string) => {
  const regex = /[?&]v=([^&]+)/;
  const match = url.match(regex);
  return match ? match[1] : null;
};

  return (
    <SafeAreaView style={styles.safeAreaContainer}>
      <ScrollView>
        <View style={{flexDirection:'row'}}>
          <TouchableOpacity style={{alignSelf:'center'}} 
          onPress={()=>{
            navigation.goBack()
          }}>
            <ChevronLeft size={responsiveScale(35)} color="#00b3ffff" />
          </TouchableOpacity>
          <View style={styles.coverContainer}>
            <Image source={movie.cover} style={styles.coverPhoto}/>
          </View>
        </View>
        
      
      <View style={styles.movieProfileContainer}>
         <Image source={movie.poster} style={styles.posterImage} resizeMode='contain'/>
         <View style={{alignItems:'flex-start',width:'50%'}}> 
          <Text style={styles.movieTitle}>{movie.name}</Text>
          <Text style={{fontSize:responsiveScale(12),color:'#ffffffff'}}>{movie.language}</Text>
          <Text style={{fontSize:responsiveScale(12),color:'#ffffffff'}}>{movie.genre}</Text>
          <View style={{borderWidth:1,borderColor:'#ffffffff',borderRadius:responsiveScale(3),paddingHorizontal:3,marginVertical:5}}>
            <Text style={{fontSize:responsiveScale(10),color:'#ffffffff',margin:'auto'}}>{movie.certification}</Text>
          </View>
          <Text style={{fontSize:responsiveScale(10),color:'#ffffffff'}}>{movie.duration_minutes} min</Text>
          <Text style={{fontSize:responsiveScale(10),color:'#ffffffff'}}>Rating : {movie.imdb_rating}</Text>
         </View> 
       </View>

       <View style={styles.innerContainer}>
        <Text style={styles.sectionTitle}>Synopsis</Text>
        <Text style={{fontSize:responsiveScale(11), color:'#ffffffff'}}>{movie.synopsis}</Text>
       </View>

      
      <View style={styles.innerContainer}>
        <Text style={styles.sectionTitle}>Cast</Text>
        <View style={styles.castContainer}>
          <FlatList 
          data={movie.cast}
          renderItem={({item})=>{
            return(
            <View style={{borderWidth:1,borderColor:'#00b3ffff',marginHorizontal:5,padding:5,borderRadius:8}}>
              <Text style={{color:'#ffffffff',margin:'auto',fontSize:responsiveScale(11),fontWeight:'500'}}>{item}</Text>
            </View>
            )
          }}
          horizontal
          showsHorizontalScrollIndicator={false}/>
        </View>
      </View>
      
      <View style={styles.innerContainer}>
        <Text style={styles.sectionTitle}>Crew</Text>
       
          <View style={{flexDirection:'row',justifyContent:'flex-start'}}>
            <Text style={{fontSize:responsiveScale(11),color:'#ffffff'}}>Director  :  </Text>
            <Text style={{fontSize:responsiveScale(11),color:'#ffffff'}}>{movie.director}</Text>
          </View>
          <View style={{flexDirection:'row',justifyContent:'flex-start'}}>
            <Text style={{fontSize:responsiveScale(11),color:'#ffffff'}}>Producer  :  </Text>
             <Text style={{fontSize:responsiveScale(11),color:'#ffffff'}}>{movie.producer.join(',\n')}</Text>
                        {/* <Text style={{fontSize:13,color:'#ffffff'}}>hgggggggggggggggggggggggggggggggggggggggggggg</Text> */}

          </View>
          <View style={{flexDirection:'row',justifyContent:'flex-start'}}>
            <Text style={{fontSize:responsiveScale(11),color:'#ffffff'}}>Music  :  </Text>
            <Text style={{fontSize:responsiveScale(11),color:'#ffffff'}}>{movie.music}</Text>
          </View>
          
        
      </View>
      </ScrollView>
      
      <TouchableOpacity style={styles.bookTicketsButton}
      onPress={() => {
                    movie.id.includes('um') ? Alert.alert('Cannot book tickets','No shows available for this movie currently!')
                    :navigation.push('Tabs',{
                      screen:'Shows',
                      params:{search:movie.name},
                    })}}>
        <Text style={{color:'white',fontSize:responsiveScale(16),fontWeight:'bold',textAlign:'center'}}>AVAILABLE SHOWS</Text>
      </TouchableOpacity>
    </SafeAreaView>
  )
}

export default MovieDetailsPage

const styles = StyleSheet.create({
  safeAreaContainer : {
    flex:1,
    // justifyContent:'center',
    // alignItems: 'center',
    backgroundColor:'#001937ff',
    // textAlign:'center',
  },
  coverContainer : {
    flex:1,
    height:130,
    borderBottomLeftRadius: 200,
    borderTopLeftRadius: 90,
    overflow:'hidden',
  },
  coverPhoto : {
    width:'100%',
    height:responsiveScale(200),
  },
  posterImage :{
    width : responsiveScale(150),
    aspectRatio:1
  },
  movieProfileContainer:{
    flex:1,
    flexDirection:'row',
    alignItems:'center',
    padding:20,
  },
  movieTitle:{
    fontSize:responsiveScale(18),
    fontWeight:'bold',
    flexShrink:1,
    color:'#00b3ffff',
    // textAlign:'center',
    marginBottom:10
  },
  sectionTitle:{
    fontSize:responsiveScale(15),
    fontWeight:'500',
    color:'#ffffffff',
    marginBottom:5,
    // textAlign:'center'
  },
  innerContainer : {
    // flex:1,
    paddingHorizontal:20,
    paddingVertical:10,
    // marginHorizontal:10,
    // backgroundColor:'green',

  },
  castContainer:{
    marginVertical:5,
  },
  bookTicketsButton:{
    backgroundColor:'#00b3ffff',
    padding:15,
    width:'90%',
    alignSelf:'center',
    borderRadius:10,
    margin:10
  }
})