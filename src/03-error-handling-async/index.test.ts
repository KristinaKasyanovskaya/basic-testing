import {
  throwError,
  throwCustomError,
  resolveValue,
  MyAwesomeError,
  rejectCustomError,
} from './index';

describe('resolveValue', () => {
  test('should resolve provided value', async () => {
    const result = await resolveValue(42);
    expect(result).toBe(42);
  });

  test('should resolve with string value', async () => {
    const result = await resolveValue('test string');
    expect(result).toBe('test string');
  });

  test('should resolve with object value', async () => {
    const obj = { key: 'value' };
    const result = await resolveValue(obj);
    expect(result).toEqual(obj);
  });

  test('should resolve with null', async () => {
    const result = await resolveValue(null);
    expect(result).toBeNull();
  });

  test('should resolve with undefined', async () => {
    const result = await resolveValue(undefined);
    expect(result).toBeUndefined();
  });
});

describe('throwError', () => {
  test('should throw error with provided message', () => {
    expect(() => throwError('Custom error message')).toThrow(
      'Custom error message',
    );
  });

  test('should throw error with default message if message is not provided', () => {
    expect(() => throwError()).toThrow('Oops!');
  });

  test('should throw Error instance', () => {
    expect(() => throwError('Test')).toThrow(Error);
  });
});

describe('throwCustomError', () => {
  test('should throw custom error', () => {
    expect(() => throwCustomError()).toThrow(MyAwesomeError);
  });

  test('should throw error with correct message', () => {
    expect(() => throwCustomError()).toThrow(
      'This is my awesome custom error!',
    );
  });

  test('should throw error that is instance of Error', () => {
    expect(() => throwCustomError()).toThrow(Error);
  });
});

describe('rejectCustomError', () => {
  test('should reject custom error', async () => {
    await expect(rejectCustomError()).rejects.toThrow(MyAwesomeError);
  });

  test('should reject with correct error message', async () => {
    await expect(rejectCustomError()).rejects.toThrow(
      'This is my awesome custom error!',
    );
  });

  test('should reject with Error instance', async () => {
    await expect(rejectCustomError()).rejects.toThrow(Error);
  });
});
