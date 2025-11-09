import axios from 'axios';
import { throttledGetDataFromApi } from './index';

jest.mock('axios');
jest.mock('lodash', () => ({
  throttle: jest.fn((fn) => fn),
}));

describe('throttledGetDataFromApi', () => {
  const mockAxiosInstance = {
    get: jest.fn(),
  };

  beforeEach(() => {
    (axios.create as jest.Mock).mockReturnValue(mockAxiosInstance);
  });

  test('should create instance with provided base url', async () => {
    const mockData = { userId: 1, id: 1, title: 'Test' };
    mockAxiosInstance.get.mockResolvedValue({ data: mockData });

    await throttledGetDataFromApi('/posts/1');

    expect(axios.create).toHaveBeenCalledWith({
      baseURL: 'https://jsonplaceholder.typicode.com',
    });
  });

  test('should perform request to correct provided url', async () => {
    const mockData = { userId: 1, id: 1, title: 'Test Post' };
    mockAxiosInstance.get.mockResolvedValue({ data: mockData });

    const relativePath = '/posts/1';
    await throttledGetDataFromApi(relativePath);

    expect(mockAxiosInstance.get).toHaveBeenCalledWith(relativePath);
  });

  test('should return response data', async () => {
    const mockData = { userId: 1, id: 1, title: 'Test Post', body: 'Content' };
    mockAxiosInstance.get.mockResolvedValue({ data: mockData });

    const result = await throttledGetDataFromApi('/posts/1');

    expect(result).toEqual(mockData);
  });

  test('should handle different endpoints', async () => {
    const mockUserData = { id: 1, name: 'John Doe', email: 'john@example.com' };
    mockAxiosInstance.get.mockResolvedValue({ data: mockUserData });

    const result = await throttledGetDataFromApi('/users/1');

    expect(mockAxiosInstance.get).toHaveBeenCalledWith('/users/1');
    expect(result).toEqual(mockUserData);
  });

  test('should handle API errors', async () => {
    const errorMessage = 'Network Error';
    mockAxiosInstance.get.mockRejectedValue(new Error(errorMessage));

    await expect(throttledGetDataFromApi('/posts/999')).rejects.toThrow(
      errorMessage,
    );
  });

  test('should create new axios instance for each call', async () => {
    const mockData1 = { id: 1, title: 'First' };
    const mockData2 = { id: 2, title: 'Second' };

    mockAxiosInstance.get.mockResolvedValueOnce({ data: mockData1 });
    mockAxiosInstance.get.mockResolvedValueOnce({ data: mockData2 });

    await throttledGetDataFromApi('/posts/1');
    await throttledGetDataFromApi('/posts/2');

    expect(axios.create).toHaveBeenCalledTimes(2);
  });
});
