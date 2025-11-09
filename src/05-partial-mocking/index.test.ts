import { mockOne, mockTwo, mockThree, unmockedFunction } from './index';

jest.mock('./index', () => {
  const originalModule =
    jest.requireActual<typeof import('./index')>('./index');

  return {
    ...originalModule,
    mockOne: jest.fn(),
    mockTwo: jest.fn(),
    mockThree: jest.fn(),
  };
});

describe('partial mocking', () => {
  afterAll(() => {
    jest.unmock('./index');
  });

  test('mockOne, mockTwo, mockThree should not log into console', () => {
    const consoleSpy = jest.spyOn(console, 'log');

    mockOne();
    mockTwo();
    mockThree();

    expect(consoleSpy).not.toHaveBeenCalled();

    consoleSpy.mockRestore();
  });

  test('unmockedFunction should log into console', () => {
    const consoleSpy = jest.spyOn(console, 'log');

    unmockedFunction();

    expect(consoleSpy).toHaveBeenCalledWith('I am not mocked');
    expect(consoleSpy).toHaveBeenCalledTimes(1);

    consoleSpy.mockRestore();
  });

  test('mockOne should be a mock function', () => {
    expect(jest.isMockFunction(mockOne)).toBe(true);
  });

  test('mockTwo should be a mock function', () => {
    expect(jest.isMockFunction(mockTwo)).toBe(true);
  });

  test('mockThree should be a mock function', () => {
    expect(jest.isMockFunction(mockThree)).toBe(true);
  });

  test('unmockedFunction should not be a mock function', () => {
    expect(jest.isMockFunction(unmockedFunction)).toBe(false);
  });

  test('mocked functions can be called without side effects', () => {
    const consoleSpy = jest.spyOn(console, 'log');

    mockOne();
    mockOne();
    mockTwo();
    mockThree();

    expect(mockOne).toHaveBeenCalledTimes(2);
    expect(mockTwo).toHaveBeenCalledTimes(1);
    expect(mockThree).toHaveBeenCalledTimes(1);
    expect(consoleSpy).not.toHaveBeenCalled();

    consoleSpy.mockRestore();
  });
});
