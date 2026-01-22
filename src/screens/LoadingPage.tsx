import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Clapperboard, Film, Popcorn } from 'lucide-react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const LoadingPage = () => {
  return (
    <SafeAreaView style={styles.safeAreaContainer}>
        <View style={{flexDirection:'row',alignItems:'center'}}>
          <Clapperboard size={70} color="#ffffff" strokeWidth={1}/>
          <Popcorn size={128} color="#ffffff" strokeWidth={1} />
          <Film size={70} color="#ffffff" strokeWidth={1}/>
        </View>
        <Text style={{color:'#ffffff',fontWeight:'bold'}}>Loading...</Text>
    </SafeAreaView>
  )
}

export default LoadingPage

const styles = StyleSheet.create({
    safeAreaContainer : {
    flex:1,
    justifyContent:'center',
    alignItems: 'center',
    backgroundColor:'#001937ff',
    textAlign:'center',
  },
})