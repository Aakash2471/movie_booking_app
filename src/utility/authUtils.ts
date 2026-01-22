import { UserRegistry } from '../model/UserRegistry';

export const validateLogin = (
  username: string,
  email: string,
  password: string
) => {
  return UserRegistry.find(
    user =>
      (user.name === username || user.email === email) &&
      user.password === password
  );
};
