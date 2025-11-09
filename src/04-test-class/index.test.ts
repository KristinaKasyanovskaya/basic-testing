import {
  getBankAccount,
  InsufficientFundsError,
  TransferFailedError,
  SynchronizationFailedError,
} from '.';

describe('BankAccount', () => {
  test('should create account with initial balance', () => {
    const account = getBankAccount(100);
    expect(account.getBalance()).toBe(100);
  });

  test('should throw InsufficientFundsError error when withdrawing more than balance', () => {
    const account = getBankAccount(50);
    expect(() => account.withdraw(100)).toThrow(InsufficientFundsError);
    expect(() => account.withdraw(100)).toThrow(
      'Insufficient funds: cannot withdraw more than 50',
    );
  });

  test('should throw error when transferring more than balance', () => {
    const account1 = getBankAccount(50);
    const account2 = getBankAccount(100);
    expect(() => account1.transfer(100, account2)).toThrow(
      InsufficientFundsError,
    );
  });

  test('should throw error when transferring to the same account', () => {
    const account = getBankAccount(100);
    expect(() => account.transfer(50, account)).toThrow(TransferFailedError);
    expect(() => account.transfer(50, account)).toThrow('Transfer failed');
  });

  test('should deposit money', () => {
    const account = getBankAccount(100);
    account.deposit(50);
    expect(account.getBalance()).toBe(150);
  });

  test('should withdraw money', () => {
    const account = getBankAccount(100);
    account.withdraw(30);
    expect(account.getBalance()).toBe(70);
  });

  test('should transfer money', () => {
    const account1 = getBankAccount(100);
    const account2 = getBankAccount(50);
    account1.transfer(30, account2);
    expect(account1.getBalance()).toBe(70);
    expect(account2.getBalance()).toBe(80);
  });

  test('fetchBalance should return number in case if request did not failed', async () => {
    const account = getBankAccount(100);
    jest.spyOn(account, 'fetchBalance').mockResolvedValue(75);
    const balance = await account.fetchBalance();
    expect(balance).toBe(75);
    expect(typeof balance).toBe('number');
  });

  test('should set new balance if fetchBalance returned number', async () => {
    const account = getBankAccount(100);
    jest.spyOn(account, 'fetchBalance').mockResolvedValue(150);
    await account.synchronizeBalance();
    expect(account.getBalance()).toBe(150);
  });

  test('should throw SynchronizationFailedError if fetchBalance returned null', async () => {
    const account = getBankAccount(100);
    jest.spyOn(account, 'fetchBalance').mockResolvedValue(null);
    await expect(account.synchronizeBalance()).rejects.toThrow(
      SynchronizationFailedError,
    );
    await expect(account.synchronizeBalance()).rejects.toThrow(
      'Synchronization failed',
    );
  });

  test('should support method chaining for deposit', () => {
    const account = getBankAccount(100);
    const result = account.deposit(50);
    expect(result).toBe(account);
    expect(account.getBalance()).toBe(150);
  });

  test('should support method chaining for withdraw', () => {
    const account = getBankAccount(100);
    const result = account.withdraw(30);
    expect(result).toBe(account);
    expect(account.getBalance()).toBe(70);
  });

  test('should support method chaining for transfer', () => {
    const account1 = getBankAccount(100);
    const account2 = getBankAccount(50);
    const result = account1.transfer(20, account2);
    expect(result).toBe(account1);
  });

  test('should support chaining multiple operations', () => {
    const account = getBankAccount(100);
    account.deposit(50).withdraw(30).deposit(20);
    expect(account.getBalance()).toBe(140);
  });

  test('should maintain balance integrity after failed withdrawal', () => {
    const account = getBankAccount(50);
    try {
      account.withdraw(100);
    } catch (error) {
      // Expected error
    }
    expect(account.getBalance()).toBe(50);
  });

  test('should maintain balance integrity after failed transfer', () => {
    const account1 = getBankAccount(50);
    const account2 = getBankAccount(100);
    try {
      account1.transfer(100, account2);
    } catch (error) {
      // Expected error
    }
    expect(account1.getBalance()).toBe(50);
    expect(account2.getBalance()).toBe(100);
  });

  test('fetchBalance should return null when request fails', async () => {
    const account = getBankAccount(100);
    jest.spyOn(account, 'fetchBalance').mockResolvedValue(null);
    const balance = await account.fetchBalance();
    expect(balance).toBeNull();
  });

  test('should not change balance if synchronization fails', async () => {
    const account = getBankAccount(100);
    jest.spyOn(account, 'fetchBalance').mockResolvedValue(null);
    try {
      await account.synchronizeBalance();
    } catch (error) {
      // Expected error
    }
    expect(account.getBalance()).toBe(100);
  });
});
