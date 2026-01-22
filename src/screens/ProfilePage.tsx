import { Alert, Image, Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useContext } from 'react'
import { Amphora, BadgeAlertIcon, CalendarDays, History, LogOut } from 'lucide-react-native'
import { useNavigation } from '@react-navigation/native'
import { AppTabParamList } from '../navigation/AppTab'
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs'
import { CurrentUserContext } from '../../App'
import { SafeAreaView } from 'react-native-safe-area-context'
import { responsiveScale } from '../utility/responsiveScale'

type Props = BottomTabScreenProps<AppTabParamList, "Profile">;
const ProfilePage = ({ navigation }: Props) => {
  
  const {auth,setAuth} = useContext(CurrentUserContext);
  
  function logout(){
    Alert.alert('Confirm','Do you want to Logout from the App?',[
        {text:'Cancel', onPress:()=>{
            return;
        }},
        {text:'OK', onPress:()=>{
            setAuth({
                isLoggedIn: false,
                currentUser: {
                    id:'',
                    name:'',
                    email:'',
                    password:'',
                    bookings:[]
                }
            });
        }}
    ])
  }

  return (
    <SafeAreaView style={styles.safeAreaContainer}>
      <View style={styles.profileContainer}>
        <View style={{justifyContent:'space-between',width:'100%'}}>
            <Text style={styles.pageTitle}>{auth.currentUser.name}</Text>
            <Text style={{color:'#00b3ffff',fontWeight:'bold'}}>@{auth.currentUser.id}</Text>
        </View>
      </View> 
      <View style={{paddingHorizontal:10}}>
        <TouchableOpacity onPress={()=>navigation.getParent()?.navigate('BookingHistory')}>
            <View style={styles.profileButtons}>
                <History color={'#ffffff'}/><Text style={{color:'#ffffff',fontWeight:700}}>Booking History</Text>
            </View>
        </TouchableOpacity>
        <TouchableOpacity onPress={()=>navigation.getParent()?.navigate('UpcomingShows')}>
            <View style={styles.profileButtons}>
                <CalendarDays color={'#ffffff'}/><Text style={{color:'#ffffff',fontWeight:700}}>Upcoming Shows</Text>
            </View>
        </TouchableOpacity>
        <TouchableOpacity onPress={logout}>
            <View style={styles.profileButtons} >
                <LogOut color={'#ffffff'}/><Text style={{color:'#ffffff',fontWeight:700}}>Logout</Text>
            </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  )
}

export default ProfilePage

const styles = StyleSheet.create({
  safeAreaContainer : {
    flex:1,
    // justifyContent:'center',
    // alignItems: 'center',
    backgroundColor:'#001937ff',
    textAlign:'center',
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
  profileContainer : {
    paddingVertical:25,
    justifyContent:'center',
    alignItems:'baseline',
    borderBottomLeftRadius: 100,
    // paddingHorizontal:60,
    paddingLeft:20
    // marginLeft:100
  },
  pageTitle:{
    color: '#00b3ffff',
    fontSize: responsiveScale(26),
    fontWeight: 'bold'
  },
  posterImage :{
    width : 220,
    aspectRatio:1
  },
  movieProfileContainer:{
    flexDirection:'row',
    marginTop:30,
    alignItems:'flex-start',
    width:'100%'
    
  },
  movieTitle:{
    fontSize:25,
    fontWeight:'bold'
  },
  sectionTitle:{
    fontSize:22,
    fontWeight:'bold'
  },
  movieDetails:{
    paddingHorizontal:15,
    justifyContent:'flex-start'
  },
  innerContainer : {
    paddingHorizontal:15,
    textAlign:'justify',
    marginVertical:10
  },
  profileButtons : {
    // width:350,
    height:40,
    fontSize:30,
    fontWeight:'bold',
    flexDirection:'row',
    alignItems:'center',
    gap:10,
    backgroundColor:'#00254dff',
    borderRadius:8,
    padding:10,
    marginTop:20,
    shadowColor: '#006effff',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  }
})