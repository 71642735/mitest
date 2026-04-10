
import { formatDate, stringToBoolean } from '../src/utils/utils.common';

describe('utils', () => {
  describe('formatDate', () => {
    it('should format a date as dd-mm-yyyy', async () => {
      const date = new Date(2024, 0, 5);
      const result = await formatDate(date);

      expect(result).toBe('05-01-2024');
    });

    it('should add leading zeros when needed', async () => {
      const date = new Date(2023, 8, 9);
      const result = await formatDate(date);

      expect(result).toBe('09-09-2023');
    });
  });

  describe('stringToBoolean', () => {
    it('should return false when input is undefined', () => {
      expect(stringToBoolean(undefined)).toBe(false);
    });

    it('should return true for "true"', () => {
      expect(stringToBoolean('true')).toBe(true);
    });

    it('should return true for "TRUE"', () => {
      expect(stringToBoolean('TRUE')).toBe(true);
    });

    it('should return false for "false"', () => {
      expect(stringToBoolean('false')).toBe(false);
    });

    it('should return false for "FALSE"', () => {
      expect(stringToBoolean('FALSE')).toBe(false);
    });

    it('should throw for invalid values', () => {
      expect(() => stringToBoolean('yes')).toThrow('Invalid input: expected "true" or "false"');
    });
  });
});
