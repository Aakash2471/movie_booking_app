import { Image, Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React from 'react'
import Carousel from 'react-native-snap-carousel'
import { Search } from 'lucide-react-native'
import { useNavigation } from '@react-navigation/native'
import { SafeAreaView } from 'react-native-safe-area-context'

const MovieListingPage = () => {
  const navigation = useNavigation();
  return (
    <SafeAreaView style={styles.safeAreaContainer}>
      <View style={styles.titleContainer}>
        <Text style={styles.pageTitle}>MOVIES</Text>
        
      </View>
      <View style={styles.searchBar}>
          <TextInput placeholder='Search movies,venues or locations'/>
          <TouchableOpacity>
            <Search size={28} strokeWidth={2.25} />
          </TouchableOpacity>
        </View>
        <TouchableOpacity onPress={()=>navigation.getParent()?.navigate('MovieDetails')}>
            <View style={styles.profileButtons}>
              <Text>Show Details</Text>
            </View>
        </TouchableOpacity>
      <Text style={{margin:'auto',fontSize:50,fontWeight:'bold',color:'#b5b5b5ff',textAlign:'center'}}>MOVIE LISTING PAGE</Text>
    </SafeAreaView>
  )
}

export default MovieListingPage

const styles = StyleSheet.create({
  safeAreaContainer : {
    flex:1,
    //justifyContent:'center',
    alignItems: 'center',
    backgroundColor:'#ffffffff',
    textAlign:'center'
  },
  searchBar: {
    backgroundColor:'#ffffffff',
    borderWidth: 2,
    borderColor: '#adadadff',
    borderRadius: 12,
    width: '80%',
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'space-between',
    paddingHorizontal:10,
    marginTop:20
  },
  icon:{
    width:30,
    height:30
  },
  titleContainer : {
    backgroundColor:'#ffcacaff',
    width:'100%',
    justifyContent:'center',
    alignItems:'baseline',
    paddingVertical:25,
    paddingLeft:50,
    borderBottomLeftRadius: 100,
    borderBottomRightRadius: 0,
  },
  pageTitle:{
    color: '#ffffffff',
    fontSize: 30,
    fontWeight: 'bold'
  },
  profileButtons : {
    width:350,
    height:40,
    fontSize:30,
    fontWeight:'bold',
    flexDirection:'row',
    alignItems:'center',
    gap:10,
    backgroundColor:'#e5e5e5ff',
    borderRadius:8,
    padding:10,
    marginTop:20
  }
  
})