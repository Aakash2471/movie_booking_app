import AsyncStorage from "@react-native-async-storage/async-storage";
import { UserRegistry } from "../model/UserRegistry";

export const isEmailValid = (email: string) =>
  /\S+@\S+\.\S+/.test(email);

type SignupInput = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export async function signupUser({
  firstName,
  lastName,
  email,
  password,
  confirmPassword,
}: SignupInput) {

  if (!firstName || !lastName || !email || !password || !confirmPassword) {
    return { success: false, message: 'Enter all fields' };
  }

  if (!isEmailValid(email)) {
    return { success: false, message: 'Enter valid mail id' };
  }

  if (password !== confirmPassword) {
    return { success: false, message: 'Password Mismatch' };
  }

  const exists = UserRegistry.some(u => u.email === email);
  if (exists) {
    return { success: false, message: 'Email already exists' };
  }

  const user = {
    id: 'uid' + Math.floor(Math.random() * 10000),
    name: `${firstName} ${lastName}`,
    email,
    password,
    bookings: [],
  };

  UserRegistry.push(user);
  await AsyncStorage.setItem('UserRegistry', JSON.stringify(UserRegistry));

  return { success: true };
}