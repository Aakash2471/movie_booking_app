import { Alert, Image, Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Amphora, BadgeAlertIcon, CalendarDays, Clapperboard, Eye, Film, History, LogOut, Popcorn } from 'lucide-react-native'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { AuthStackParamList } from '../navigation/AuthStack'
import { UserRegistry } from '../model/UserRegistry'
import AsyncStorage from '@react-native-async-storage/async-storage';
import {loadUsers} from '../utility/loadData'
import { signupUser } from '../utility/signUpUtil'
import { SafeAreaView } from 'react-native-safe-area-context'
import { responsiveScale } from '../utility/responsiveScale'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'

type Props = NativeStackScreenProps<AuthStackParamList, "Signup">;

const SignUpPage = ({ navigation }: Props) => {
  const [firstName,setFirstName] = useState<string>('');
  const [lastName,setLastName] = useState<string>('');
  const [email,setEmail] = useState<string>('');
  const [password,setPassword] = useState<string>('');
  const [confirmPassword,setConfirmPassword] = useState<string>('');
  const [isLoading,setIsLoading] = useState<boolean>(false);
  const [seePassWord,setSeePassWord] = useState<boolean>(false);
  const [seeConfirmPassWord,setSeeConfirmPassWord] = useState<boolean>(false);
  
  const isEmail = (text: string) => /\S+@\S+\.\S+/.test(text);
  


  async function trySignUp(){
    if(isLoading)
        return;
    setIsLoading(true);
    const result = await signupUser({
    firstName,
    lastName,
    email,
    password,
    confirmPassword,
  });

  setIsLoading(false);

  if (!result.success) {
    Alert.alert('Error', result.message);
    return;
  }

  Alert.alert('Success', 'Signed Up Successfully!', [
    { text: 'OK', onPress: () => navigation.navigate('Login') },
  ]);
  }
  

  return (
    <SafeAreaView style={styles.safeAreaContainer}>
      <KeyboardAwareScrollView 
        enableOnAndroid={true}
        keyboardShouldPersistTaps='handled'
        contentContainerStyle={{ flexGrow:1,justifyContent:'center'}}>
      <View style={{flexDirection:'row',alignItems:'center',alignSelf:'center',margin:10}}>
          <Clapperboard size={50} color="#00b3ffff" strokeWidth={1}/>
          <Popcorn size={85} color="#00b3ffff" strokeWidth={1} />
          <Film size={50} color="#00b3ffff" strokeWidth={1}/>
      </View>
      <View style={styles.loginTextBox}>
        <TextInput placeholder='First name' value={firstName} onChangeText={setFirstName} placeholderTextColor={'#a6a6a6ff'} style={{color:'#ffffff',width:'100%',fontSize: responsiveScale(13)}}/>
      </View>
      <View style={styles.loginTextBox}>
        <TextInput placeholder='Last name' value={lastName} onChangeText={setLastName} placeholderTextColor={'#a6a6a6ff'} style={{color:'#ffffff',width:'100%',fontSize: responsiveScale(13)}}/>
      </View>
      <View style={styles.loginTextBox}>
        <TextInput placeholder='Email' value={email} onChangeText={setEmail} placeholderTextColor={'#a6a6a6ff'} style={{color:'#ffffff',width:'100%',fontSize: responsiveScale(13)}}/>
      </View>
      <View style={styles.loginTextBox}>
        <TextInput placeholder='Create Password' value={password} onChangeText={setPassword} secureTextEntry={seePassWord?false:true} placeholderTextColor={'#a6a6a6ff'} style={{color:'#ffffff',width:'80%',fontSize: responsiveScale(13)}}/>
        <TouchableOpacity onPress={()=>setSeePassWord(!seePassWord)}><Eye size={18} strokeWidth={0.75} color={'#a6a6a6ff'}/></TouchableOpacity>
      </View>
      <View style={styles.loginTextBox}>
        <TextInput placeholder='Confirm Password' value={confirmPassword} onChangeText={setConfirmPassword} secureTextEntry={seeConfirmPassWord?false:true} placeholderTextColor={'#a6a6a6ff'} style={{color:'#ffffff',width:'80%',fontSize: responsiveScale(13)}}/>
        <TouchableOpacity onPress={()=>setSeeConfirmPassWord(!seeConfirmPassWord)}><Eye size={18} strokeWidth={0.75} color={'#a6a6a6ff'}/></TouchableOpacity>
      </View>
      <TouchableOpacity onPress={trySignUp}>
        <View style={styles.loginButtons}>
          <Text 
          style={{color:'white',fontWeight:'bold',fontSize: responsiveScale(18)}}>Sign Up</Text>
        </View>
      </TouchableOpacity>
      <View style={{flexDirection:'row',alignItems:'center',justifyContent:'center',marginTop:10}}>
        <Text style={{color:'#ffffff'}}>Already have an account?</Text>
        <TouchableOpacity onPress={()=>navigation.navigate('Login')}><Text style={{color:'#00b3ffff',fontWeight:'bold',}}>  Login</Text></TouchableOpacity>
      </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  )
}

export default SignUpPage;

const styles = StyleSheet.create({
  safeAreaContainer : {
    flex:1,
    // justifyContent:'center',
    backgroundColor:'#001937ff',
  },
  loginTextBox: {
    backgroundColor:'#094c6bff',
    borderRadius: 8,
    width: '70%',
    alignSelf:'center',
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'space-between',
    paddingHorizontal:10,
    marginVertical:10,
    borderWidth:1,
    borderColor:'#a6a6a6ff'
  },
  loginButtons : {
    width: '70%',
    alignItems:'center',
    alignSelf:'center',
    backgroundColor:'#00b3ffff',
    borderRadius:8,
    padding:10,
    marginTop:30
  }
})