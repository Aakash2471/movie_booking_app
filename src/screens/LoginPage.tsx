import {
  Alert,
  Image,
  KeyboardAvoidingView,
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
  Clapperboard,
  Eye,
  Film,
  History,
  LogOut,
  Popcorn,
} from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { AuthStackParamList } from '../navigation/AuthStack';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { UserRegistry } from '../model/UserRegistry';
import { CurrentUserContext } from '../../App';
import { loadUsers } from '../utility/loadData';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { validateLogin } from '../utility/authUtils';
import { responsiveScale } from '../utility/responsiveScale';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

const LoginPage = ({ navigation }: Props) => {
  const [loginUserName, setLoginUserName] = useState<string>('');
  const [loginEmailId, setLoginEmailId] = useState<string>('');
  const [loginPassword, setLoginPassword] = useState<string>('');
  const [seePassword, setSeePassword] = useState<boolean>(false);
  const { auth, setAuth } = useContext(CurrentUserContext);

  async function tryLogin() {
    await loadUsers();
    const user = validateLogin(loginUserName, loginEmailId, loginPassword);
    if (user) {
      setAuth({ currentUser: user, isLoggedIn: true });
    } else {
      Alert.alert('Credentials Mismatch', 'Enter valid credentials', [
        {
          text: 'OK',
          onPress: () => {
            setLoginUserName('');
            setLoginEmailId('');
            setLoginPassword('');
          },
        },
      ]);
    }
  }

  return (
    <SafeAreaView style={styles.safeAreaContainer}>
      <KeyboardAwareScrollView
      enableOnAndroid={true}
      keyboardShouldPersistTaps='handled'
      contentContainerStyle={{ flexGrow:1,justifyContent:'center'}}
      >
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            alignSelf: 'center',
            margin: 10,
          }}
        >
          <Clapperboard size={50} color="#00b3ffff" strokeWidth={1} />
          <Popcorn size={85} color="#00b3ffff" strokeWidth={1} />
          <Film size={50} color="#00b3ffff" strokeWidth={1} />
        </View>
        <View style={styles.loginTextBox}>
          <TextInput
            placeholder="Username"
            value={loginUserName}
            onChangeText={setLoginUserName}
            placeholderTextColor={'#a6a6a6ff'}
            style={{
              color: '#ffffff',
              width: '100%',
              fontSize: responsiveScale(13),
            }}
          />
        </View>
        <Text style={{ color: '#a6a6a6ff', textAlign: 'center' }}>OR</Text>
        <View style={styles.loginTextBox}>
          <TextInput
            placeholder="Email"
            value={loginEmailId}
            onChangeText={setLoginEmailId}
            placeholderTextColor={'#a6a6a6ff'}
            style={{
              color: '#ffffff',
              width: '100%',
              fontSize: responsiveScale(13),
            }}
          />
        </View>
        <View style={styles.loginTextBox}>
          <TextInput
            placeholder="Password"
            value={loginPassword}
            onChangeText={setLoginPassword}
            secureTextEntry={seePassword ? false : true}
            placeholderTextColor={'#a6a6a6ff'}
            style={{
              color: '#ffffff',
              width: '80%',
              fontSize: responsiveScale(13),
            }}
          />
          <TouchableOpacity onPress={() => setSeePassword(!seePassword)}>
            <Eye size={18} strokeWidth={0.75} color={'#a6a6a6ff'} />
          </TouchableOpacity>
        </View>
        <TouchableOpacity onPress={tryLogin}>
          <View style={styles.loginButtons}>
            <Text
              style={{
                color: 'white',
                fontWeight: 'bold',
                fontSize: responsiveScale(18),
              }}
            >
              Login
            </Text>
          </View>
        </TouchableOpacity>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: 10,
          }}
        >
          <Text style={{ color: '#ffffff' }}>Do not have an account?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
            <Text style={{ color: '#00b3ffff', fontWeight: 'bold' }}>
              {' '}
              Sign Up
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

export default LoginPage;

const styles = StyleSheet.create({
  safeAreaContainer: {
    flex: 1,
    // justifyContent: 'center',
    // alignItems: 'center',
    backgroundColor: '#001937ff',
    // textAlign:'center',
  },
  loginTextBox: {
    backgroundColor: '#094c6bff',
    borderRadius: 8,
    width: '70%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: '#a6a6a6ff',
    alignSelf: 'center',
  },
  loginButtons: {
    width: '70%',
    fontWeight: 'bold',
    alignSelf: 'center',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#00b3ffff',
    borderRadius: 8,
    padding: 10,
    marginTop: 30,
  },
});
