import { Alert, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { AppStackParamList } from '../navigation/AppStack'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { ChevronLeft, Pencil, Search } from 'lucide-react-native'
import { FlatList } from 'react-native'
import { ViewStyle } from 'react-native'
import { ReactNativeZoomableView } from '@openspacelabs/react-native-zoomable-view'
import SeatCountModal from '../modal/seatCountModal'
import { ShowList } from '../model/data'
import { BookingRegistry } from '../model/BookingRegistry'
import { loadBookings } from '../utility/loadData'
import { SafeAreaView } from 'react-native-safe-area-context'
import { responsiveScale } from '../utility/responsiveScale'







type BookingPageProps = NativeStackScreenProps<AppStackParamList,'BookingPage'>
const BookingPage = ({route,navigation}:BookingPageProps) => {
 
  const {cinemaId, time, timeSlot, showList} = route.params;
  console.log(showList)
  const activeDates:Date[] = [];
  const today = new Date();
  const [dateClicked,setDateClicked] = useState(today)
  const [timeClicked,setTimeClicked] = useState(time)
  const [bindToBorders, setBindToBorders] = useState(true);
  const [seatCount,setSeatCount] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [bookingArray, setBookingArray]=useState<string[]>([]);
  const [totalPrice,setTotalPrice] = useState<number>(0);
  const [bookedSeats,setBookedSeats] = useState<string[]>([]);
 
  useEffect(() => {
  const timeout = setTimeout(() => setShowModal(true), 0);
  return () => clearTimeout(timeout);      
}, []);



  const next5days = ()=>{
    for(let i=0;i<5;i++){
      const nextDay = new Date();
      nextDay.setDate(today.getDate()+i)
      activeDates.push(nextDay);
    }
    return activeDates;
  }
  
  const handleDateClick = (item: Date)=>{
    setDateClicked(item)
    setBookingArray([])
  }
  const applyDateStyle = (item:Date):ViewStyle=>{
    return dateClicked.getDate()!==item.getDate() ? { height: 40, width: 40, margin: 0, borderBottomLeftRadius: 15, justifyContent:'center', alignItems:'center' }
    : {height:40, width:40, backgroundColor: '#ffffffff', margin: 0, borderBottomLeftRadius: 15, justifyContent:'center', alignItems:'center' }
  }

  const handleTimeClick = (item:string)=>{
    setTimeClicked(item)
    setBookingArray([])
  }

  const showId= showList.find((show)=> show.time===timeClicked)!.id;
  
  // const getBookedSeats = async () => {
  //   await loadBookings();
  //   return BookingRegistry.filter((booking)=>booking.date.getTime===dateClicked.getTime && booking.show_id===showId).flatMap((bookings)=>bookings.seats)
  // }

  const normalizeDate = (d: Date) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();

useEffect(() => {
  const fetchBookedSeats = async () => {
    await loadBookings();
    console.log('BookingRegistry:', BookingRegistry);

    const seats = BookingRegistry
      .filter(
        booking =>
          normalizeDate(new Date(booking.date)) === normalizeDate(dateClicked) &&
          booking.show_id === showId
      )
      .flatMap(booking => booking.seats);

    console.log('Booked seats for this show/date:', seats);
    setBookedSeats(seats);
  };

  fetchBookedSeats();
}, [showId, dateClicked]);

  
  const handleSeatClick = (seat: string, seatArray: string[], price: number|undefined) => {
  console.log('Checking seat', seat, 'bookedSeats:', bookedSeats);
  if(bookingArray.length>seatCount) bookingArray.length=seatCount
  if (bookedSeats.includes(seat)) return;

  let currentBooking = bookingArray;

  if (bookingArray.length === seatCount) {
    currentBooking = [];
    setTotalPrice(0);
  }

  let remainingSeat = seatCount - currentBooking.length;
  if (remainingSeat <= 0) return;

  const match = seat.match(/^([A-Z]+)(\d+)$/);
  if (!match) return;

  const row = match[1];
  let seatNumber = Number(match[2]);
  const newSeats: string[] = [];

  while (remainingSeat > 0) {
    const checkSeat = row + seatNumber;

    if (!seatArray.includes(checkSeat) ||
        bookedSeats.includes(checkSeat) ||
        currentBooking.includes(checkSeat)) {
      break;
    }

    newSeats.push(checkSeat);
    remainingSeat--;
    seatNumber++;
    if(!price) return;
    setTotalPrice(prev=>prev+price)
  }
  setBookingArray([...currentBooking, ...newSeats]);
  console.log('bookingArray.length:', bookingArray.length, 'seatCount:', seatCount);
};


  const applyTimeStyle = (item:string):ViewStyle=>{
    return timeClicked===item ? { padding: 6,
                          marginRight: 8,
                          marginBottom: 8,
                          backgroundColor: '#ffffffff',
                          borderColor: '#b4dcffff',
                          borderWidth:2,
                          borderRadius: 8,
                          height:35}
    :  { padding: 6,
         marginRight: 8,
         marginBottom: 8,
         backgroundColor: '#b4dcffff',
         borderWidth:2,
         borderRadius: 8,
         height:35}
  }
  
  const normal_rows = showList.find((show)=>show.time===timeClicked)?.normal_seats.row;
  const normal_column = showList.find((show)=>show.time===timeClicked)?.normal_seats.column;
  const premium_rows = showList.find((show)=>show.time===timeClicked)?.premium_seats.row;
  const premium_column = showList.find((show)=>show.time===timeClicked)?.normal_seats.column;

  const normal_price = showList.find((show)=>show.time===timeClicked)?.normal_seats.price;
  const premium_price = showList.find((show)=>show.time===timeClicked)?.premium_seats.price;
  
  const normalSeatMap = () => {
    const normalSeat = []
    if(!normal_rows || !normal_column) return [];
    for(let i=0;i<normal_rows.length;i++){
      for(let j=1;j<=normal_column;j++){
        normalSeat.push(normal_rows[i]+j);
      }
    }
    
    
    return normalSeat;
  }

  const premiumSeatMap = () => {
    const premiumSeat = []
    
    if(!premium_rows || !premium_column) return [];
    for(let i=0;i<premium_rows.length;i++){
      for(let j=1;j<=premium_column;j++){
        premiumSeat.push(premium_rows[i]+j);
      }
    }
    
    
    return premiumSeat;
  }

  const normalSeats = normalSeatMap();
  const premiumSeats = premiumSeatMap();
  const normalPrice = showList.find((show)=>show.id===showId)?.normal_seats.price;
  const premiumPrice = showList.find((show)=>show.id===showId)?.premium_seats.price;
  
  

  return (
    <SafeAreaView style={showModal===true?[styles.safeAreaContainer,{opacity:0.4}]:styles.safeAreaContainer}>
          <SeatCountModal
            visible={showModal}
            value={seatCount}
            min={1}
            max={10}
            onChange={setSeatCount}
            onCancel={() => {navigation.goBack()}}
            onConfirm={() => {
              console.log('Confirmed seats:', seatCount);
              setShowModal(false);
            }}
/>
      <View style={{flexDirection:'row'}}>
          <TouchableOpacity style={{alignSelf:'center'}} 
          onPress={()=>{
            Alert.alert('Confirm','Do you want to leave this page ?',[
                    {text:'Cancel', onPress:()=>{
                        return;
                    }},
                    {text:'OK', onPress:()=>{
                        navigation.goBack()
                    }}
                ])
          }}>
            <ChevronLeft size={responsiveScale(35)} color="#00b3ffff" />
          </TouchableOpacity>
      <View style={styles.profileContainer}>
        <Text style={{color:'white',fontSize:responsiveScale(14),fontWeight:'800',textAlign:'center'}}>{ShowList.cinemas.find((cinema)=> cinemaId===cinema.id)?.name}</Text>
        <Text style={{color:'white',fontSize:responsiveScale(10),fontWeight:'700',textAlign:'center'}}>Screen: {showList.find((show)=>show.time===timeClicked)?.screen}</Text>
        <FlatList
        data={next5days()}
        style={{marginBottom:5,alignSelf:'center'}}
        horizontal
        keyExtractor={(item) => item.toDateString()}
        renderItem={({ item }) => {
          return (
            <TouchableOpacity style={applyDateStyle(item)}
            onPress={()=>handleDateClick(item)}>
              <Text style={{ fontSize: responsiveScale(14), fontWeight: 'bold', color: '#000000ff', textAlign: 'center' }}>
                {item.getDate()}
              </Text>
              <Text style={{ fontSize: responsiveScale(9),fontWeight: 'bold'}}>
                {item.toLocaleString('en-US', {weekday:'short'})}
              </Text>
            </TouchableOpacity>
          );
        }}
      />
      </View>
      </View>
      <View style={{alignItems:'center', paddingTop:10}}>
       <FlatList
       data={timeSlot}
       horizontal
       renderItem={({item})=>{
        return(
          <TouchableOpacity style={applyTimeStyle(item)}
              onPress={()=>handleTimeClick(item)}>
            <Text style={{ color: '#010101ff' , fontWeight:'600',fontSize:responsiveScale(11)}}>{item}</Text>
          </TouchableOpacity>
        )
       }}/>
      </View>
      {/* <View> */}
    <View style={{flexDirection:'row',justifyContent:'space-between',paddingHorizontal:10}}>
      <View style={{flexDirection:'row'}}>
        <View style={{alignItems:'center',marginHorizontal:5}}>
          <View style={[styles.availableSeats,{height:responsiveScale(15),width:responsiveScale(15)}]}/>
          <Text style={{color:'#ffffff', fontSize:responsiveScale(10)}}>Available</Text>
        </View>
        <View style={{alignItems:'center',marginHorizontal:5}}>
          <View style={[styles.bookedSeats,{height:responsiveScale(15),width:responsiveScale(15)}]}/>
          <Text style={{color:'#ffffff', fontSize:responsiveScale(10)}}>Not Available</Text>
        </View>
        <View style={{alignItems:'center',marginHorizontal:5}}>
          <View style={[styles.selectedSeats,{height:responsiveScale(15),width:responsiveScale(15)}]}/>
          <Text style={{color:'#ffffff', fontSize:responsiveScale(10)}}>Selected</Text>
        </View>
      </View>
      <View style={{alignItems:'flex-end'}}>
        <Text style={{color:'#ffffffff',fontSize:responsiveScale(10),fontWeight:'400'}}>Available Seats: {(normalSeats.length+premiumSeats.length)-bookedSeats.length}</Text>
        <View style={{flexDirection:'row', alignItems:'center',marginTop:5}}>
          <TouchableOpacity onPress={() => setShowModal(true)}>
            <Pencil size={14} color="#00b3ffff" strokeWidth={1.5} />
          </TouchableOpacity>
          <Text style={{fontSize:responsiveScale(10),color:'#00b3ffff',fontWeight:'400',marginRight:10}}> Count: {seatCount}</Text>
        </View>
      </View>
      
    </View>
     <View style={{padding:10,flex:1,backgroundColor:'#002442ff',borderRadius:'40%'}}>
        <ReactNativeZoomableView
        maxZoom={2}
        minZoom={0.5}
        zoomStep={0.3}
        initialZoom={0.65}
        bindToBorders={true}
        disablePanOnInitialZoom={true}
        doubleTapZoomToCenter={true}
        style={{height:'50%',width:'160%'}}
        // style={{flex:1}}
        > 
          
          <View 
          style={{padding:5,width:'100%',alignItems:'center'}}
          > 
          {premiumSeatMap()?.length!==0 && <Text style={{color:'#ffffff'}}>PREMIUM SEATS: Rs.{premium_price}</Text>}
          <FlatList
            data={premiumSeats}
            keyExtractor={(item)=>item}
            renderItem={({item})=>{
              return(
              <TouchableOpacity style={{marginVertical:5}} onPress={()=>handleSeatClick(item,premiumSeats,premiumPrice)}>
                <View style={bookedSeats.includes(item)?styles.bookedSeats:bookingArray.includes(item)?styles.selectedSeats:styles.availableSeats}>
                  <Text style={{color:'white',fontSize:responsiveScale(7),fontWeight:'700',margin:'auto'}}>{item}</Text>
                </View>
              </TouchableOpacity>
              )
            }}
            numColumns={premium_column}
            extraData={bookedSeats}
/>
        </View>
        
        
        <View style={{marginTop:10,alignItems:'center'}}>
          <Text style={{color:'#ffffff'}}>NORMAL SEATS: Rs.{normal_price}</Text>
          <FlatList
            data={normalSeats}
            keyExtractor={(item)=>item}
            renderItem={({item})=>{
              return(
              <TouchableOpacity style={{marginVertical:5}} onPress={()=>handleSeatClick(item,normalSeats,normalPrice)}>
                <View style={bookedSeats.includes(item)?styles.bookedSeats:bookingArray.includes(item)?styles.selectedSeats:styles.availableSeats}>
                  <Text style={{color:'white',fontSize:responsiveScale(7),fontWeight:'700',margin:'auto'}}>{item}</Text>
                </View>
              </TouchableOpacity>
              )
            }}
            numColumns={normal_column}
            extraData={bookedSeats}
/>
        </View>
      </ReactNativeZoomableView>
       </View>
      {bookingArray.length===seatCount && (
        <View style={{justifyContent:'space-evenly',padding:20,flexDirection:'row',backgroundColor:'#ffffffff',zIndex:1000,borderTopLeftRadius:30,borderTopRightRadius:30,bottom:0}}>
        <View style={{width:'45%'}}>
            <Text style={{color:'black',fontWeight:'600',fontSize:responsiveScale(12)}}>Total Price: </Text>
            <Text style={{color:'black',fontWeight:'bold',fontSize:responsiveScale(20)}}>Rs. {totalPrice}</Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('BookingConfirmation',{ cinemaId:cinemaId ,time:timeClicked ,showId:showId , bookingArray:bookingArray,date:dateClicked, totalPrice:totalPrice})}>
        <View style={{backgroundColor:'#003561ff',borderRadius:8,padding:10}}>
          <Text style={{fontWeight:'900',color:'white',fontSize:responsiveScale(16),textAlign:'center'}}>BOOK SEATS</Text>
        </View>
        </TouchableOpacity>
      </View> 
      )} 
      
      
      {/* </View> */}
    </SafeAreaView>
  )
}

export default BookingPage

const styles = StyleSheet.create({
  safeAreaContainer : {
    flex:1,
    // justifyContent:'center',
    // alignItems: 'center',
    backgroundColor:'#001937ff',
    // textAlign:'center',
    
  },
  profileContainer : {
    flex:1,
    backgroundColor:'#00b3ffff',
    // width:'85%',
    // justifyContent:'center',
    // alignItems:'center',
    // paddingVertical:5,
    borderBottomLeftRadius: 200,
    borderTopLeftRadius: 90,
    padding:5,
    // marginLeft:0,
    // zIndex:1000
  },
  profileHeader:{
    flexDirection:'row',
    // backgroundColor:'green',
    justifyContent:'space-evenly',
    alignItems:'flex-end',
    marginBottom:5
  },
  // pageTitle:{
  //   color: '#ffffffff',
  //   fontSize: 30,
  //   fontWeight: 'bold'
  // },
  // posterImage :{
  //   width : 220,
  //   aspectRatio:1
  // },
  // movieProfileContainer:{
  //   flexDirection:'row',
  //   marginTop:30,
  //   alignItems:'flex-start',
  //   width:'100%'
    
  // },
  // movieTitle:{
  //   fontSize:25,
  //   fontWeight:'bold'
  // },
  // sectionTitle:{
  //   fontSize:22,
  //   fontWeight:'bold'
  // },
  // movieDetails:{
  //   paddingHorizontal:15,
  //   justifyContent:'flex-start'
  // },
  // innerContainer : {
  //   paddingHorizontal:15,
  //   textAlign:'justify',
  //   marginVertical:10
  // },
  // profileButtons : {
  //   width:350,
  //   height:40,
  //   fontSize:30,
  //   fontWeight:'bold',
  //   flexDirection:'row',
  //   alignItems:'center',
  //   gap:10,
  //   backgroundColor:'#e5e5e5ff',
  //   borderRadius:8,
  //   padding:10,
  //   marginTop:20
  // },
  selectedSeats:{
    height:responsiveScale(20),
    width:responsiveScale(20),
    padding:'auto',
    margin:1,
    marginVertical:0,
    borderRadius:5,
    borderColor:'green',
    borderWidth:2,
    backgroundColor:'#1aae30ff'
  },
  bookedSeats:{
    height:responsiveScale(20),
    width:responsiveScale(20),
    padding:'auto',
    margin:1,
    marginVertical:0,
    borderRadius:5,
    borderColor:'#686868ff',
    borderWidth:2,
    
  },
  availableSeats:{
    height:responsiveScale(20),
    width:responsiveScale(20),
    padding:'auto',
    margin:1,
    marginVertical:0,
    borderRadius:5,
    borderColor:'#66ff61ff',
    borderWidth:2,
  },

})