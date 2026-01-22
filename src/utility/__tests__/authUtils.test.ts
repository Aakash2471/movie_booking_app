import { validateLogin } from '../authUtils';
import { UserRegistry } from '../../model/UserRegistry';


describe('validateLogin()', () => {
  beforeEach(() => {
    UserRegistry.length = 0;

    UserRegistry.push({
      id: '1',
      name: 'john',
      email: 'john@mail.com',
      password: '1234',
      bookings: []
    });
  });

  test('logs in using username', () => {
    const user = validateLogin('john', '', '1234');
    expect(user?.name).toBe('john');
  });

  test('logs in using email', () => {
    const user = validateLogin('', 'john@mail.com', '1234');
    expect(user?.email).toBe('john@mail.com');
  });

  test('fails with wrong password', () => {
    const user = validateLogin('john', '', 'wrong');
    expect(user).toBeUndefined();
  });

  test('fails for unknown user', () => {
    const user = validateLogin('doe', '', '1234');
    expect(user).toBeUndefined();
  });
});




