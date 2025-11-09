import { simpleCalculator, Action } from './index';

const testCasesForValidOperations = [
  { a: 1, b: 2, action: Action.Add, expected: 3 },
  { a: 2, b: 2, action: Action.Add, expected: 4 },
  { a: 3, b: 2, action: Action.Add, expected: 5 },
  { a: 10, b: 4, action: Action.Subtract, expected: 6 },
  { a: 5, b: 3, action: Action.Subtract, expected: 2 },
  { a: 0, b: 10, action: Action.Subtract, expected: -10 },
  { a: 6, b: 7, action: Action.Multiply, expected: 42 },
  { a: 5, b: 5, action: Action.Multiply, expected: 25 },
  { a: 3, b: 0, action: Action.Multiply, expected: 0 },
  { a: 15, b: 3, action: Action.Divide, expected: 5 },
  { a: 20, b: 4, action: Action.Divide, expected: 5 },
  { a: 7, b: 2, action: Action.Divide, expected: 3.5 },
  { a: 2, b: 3, action: Action.Exponentiate, expected: 8 },
  { a: 5, b: 2, action: Action.Exponentiate, expected: 25 },
  { a: 10, b: 0, action: Action.Exponentiate, expected: 1 },
];

const testCasesForInvalidActions = [
  { a: 1, b: 2, action: 'invalid' },
  { a: 5, b: 3, action: '%' },
  { a: 10, b: 2, action: null },
  { a: 7, b: 4, action: undefined },
];

const testCasesForInvalidArguments = [
  { a: 'string', b: 3, action: Action.Add },
  { a: 5, b: 'string', action: Action.Add },
  { a: null, b: 3, action: Action.Add },
  { a: 5, b: null, action: Action.Subtract },
  { a: undefined, b: 5, action: Action.Multiply },
  { a: 10, b: undefined, action: Action.Divide },
  { a: undefined, b: undefined, action: Action.Exponentiate },
  { a: true, b: 5, action: Action.Add },
  { a: 3, b: false, action: Action.Subtract },
];

describe('simpleCalculator', () => {
  test.each(testCasesForValidOperations)(
    'should correctly perform $action operation: $a $action $b = $expected',
    ({ a, b, action, expected }) => {
      const result = simpleCalculator({ a, b, action });
      expect(result).toBe(expected);
    },
  );

  test.each(testCasesForInvalidActions)(
    'should return null for invalid action: $action',
    ({ a, b, action }) => {
      const result = simpleCalculator({ a, b, action });
      expect(result).toBeNull();
    },
  );

  test.each(testCasesForInvalidArguments)(
    'should return null for invalid arguments: a=$a, b=$b',
    ({ a, b, action }) => {
      const result = simpleCalculator({ a, b, action });
      expect(result).toBeNull();
    },
  );
});
