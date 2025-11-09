import { generateLinkedList } from './index';

describe('generateLinkedList', () => {
  // Check match by expect(...).toStrictEqual(...)
  test('should generate linked list from values 1', () => {
    const elements = [1, 2, 3];
    const result = generateLinkedList(elements);

    expect(result).toStrictEqual({
      value: 1,
      next: {
        value: 2,
        next: {
          value: 3,
          next: {
            value: null,
            next: null,
          },
        },
      },
    });
  });

  // Check match by comparison with snapshot
  test('should generate linked list from values 2', () => {
    const elements = [1, 2, 3];
    const result = generateLinkedList(elements);

    expect(result).toMatchSnapshot();
  });

  test('should generate empty linked list from empty array using strict equal', () => {
    const elements: number[] = [];
    const result = generateLinkedList(elements);

    expect(result).toStrictEqual({
      value: null,
      next: null,
    });
  });

  test('should generate empty linked list from empty array using snapshot', () => {
    const elements: number[] = [];
    const result = generateLinkedList(elements);

    expect(result).toMatchSnapshot();
  });

  test('should generate linked list with single element using strict equal', () => {
    const elements = ['single'];
    const result = generateLinkedList(elements);

    expect(result).toStrictEqual({
      value: 'single',
      next: {
        value: null,
        next: null,
      },
    });
  });

  test('should generate linked list with single element using snapshot', () => {
    const elements = ['single'];
    const result = generateLinkedList(elements);

    expect(result).toMatchSnapshot();
  });

  test('should generate linked list with strings using strict equal', () => {
    const elements = ['a', 'b', 'c'];
    const result = generateLinkedList(elements);

    expect(result).toStrictEqual({
      value: 'a',
      next: {
        value: 'b',
        next: {
          value: 'c',
          next: {
            value: null,
            next: null,
          },
        },
      },
    });
  });

  test('should generate linked list with strings using snapshot', () => {
    const elements = ['a', 'b', 'c'];
    const result = generateLinkedList(elements);

    expect(result).toMatchSnapshot();
  });

  test('should generate linked list with objects using strict equal', () => {
    const elements = [{ id: 1 }, { id: 2 }];
    const result = generateLinkedList(elements);

    expect(result).toStrictEqual({
      value: { id: 1 },
      next: {
        value: { id: 2 },
        next: {
          value: null,
          next: null,
        },
      },
    });
  });

  test('should generate linked list with objects using snapshot', () => {
    const elements = [{ id: 1 }, { id: 2 }];
    const result = generateLinkedList(elements);

    expect(result).toMatchSnapshot();
  });

  test('should generate linked list with mixed types using snapshot', () => {
    const elements = [1, 'two', 3, 'four', 5];
    const result = generateLinkedList(elements);

    expect(result).toMatchSnapshot();
  });

  test('should generate linked list with longer array using snapshot', () => {
    const elements = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const result = generateLinkedList(elements);

    expect(result).toMatchSnapshot();
  });
});
