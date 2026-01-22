
import { Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserRegistry } from '../../model/UserRegistry';
import { isEmailValid, signupUser } from '../../utility/signUpUtil'; 

jest.mock('@react-native-async-storage/async-storage', () => ({
  setItem: jest.fn(() => Promise.resolve()),
  getItem: jest.fn(() => Promise.resolve(null)),
  removeItem: jest.fn(() => Promise.resolve()),
}));

jest.spyOn(Alert, 'alert').mockImplementation((title, message, buttons) => {
  return null;
});

describe('Signup Utility', () => {
  beforeEach(() => {
    UserRegistry.length = 0;
    jest.clearAllMocks();
  });

  test('validates email correctly', () => {
    expect(isEmailValid('test@example.com')).toBe(true);
    expect(isEmailValid('invalid-email')).toBe(false);
  });

  test('successfully signs up a new user', async () => {
    const result = await signupUser({
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      password: '123456',
      confirmPassword: '123456',
    });

    expect(result.success).toBe(true);
    expect(UserRegistry.length).toBe(1);
    expect(UserRegistry[0].email).toBe('john@example.com');
    expect(AsyncStorage.setItem).toHaveBeenCalledTimes(1);
  });

  test('fails if email already exists', async () => {
    UserRegistry.push({
      id: 'uid1',
      name: 'Existing User',
      email: 'existing@example.com',
      password: '123456',
      bookings: [],
    });

    const result = await signupUser({
      firstName: 'John',
      lastName: 'Doe',
      email: 'existing@example.com',
      password: '123456',
      confirmPassword: '123456',
    });

    expect(result.success).toBe(false);
    expect(result.message).toBe('Email already exists');
  });

  test('fails if passwords do not match', async () => {
    const result = await signupUser({
      firstName: 'John',
      lastName: 'Doe',
      email: 'john2@example.com',
      password: '123456',
      confirmPassword: '654321',
    });

    expect(result.success).toBe(false);
    expect(result.message).toBe('Password Mismatch');
  });

  test('fails if any field is empty', async () => {
    const result = await signupUser({
      firstName: '',
      lastName: 'Doe',
      email: 'john3@example.com',
      password: '123456',
      confirmPassword: '123456',
    });

    expect(result.success).toBe(false);
    expect(result.message).toBe('Enter all fields');
  });
});
