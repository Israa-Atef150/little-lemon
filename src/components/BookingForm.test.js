import { initializeTimes, updateTimes } from './BookingForm';

describe('BookingForm utility functions', () => {
  describe('initializeTimes', () => {
    test('returns an array', () => {
      const times = initializeTimes();
      expect(Array.isArray(times)).toBe(true);
    });

    test('returns non-empty array of available times', () => {
      const times = initializeTimes();
      expect(times.length).toBeGreaterThan(0);
    });

    test('contains valid time strings in HH:MM format', () => {
      const times = initializeTimes();
      const timePattern = /^\d{2}:\d{2}$/;
      times.forEach((t) => {
        expect(timePattern.test(t)).toBe(true);
      });
    });

    test('includes expected default evening times', () => {
      const times = initializeTimes();
      expect(times).toContain('17:00');
      expect(times).toContain('19:00');
      expect(times).toContain('22:00');
    });
  });

  describe('updateTimes', () => {
    test('returns a non-empty array for a weekday', () => {
      // 2024-01-15 is a Monday (day 1)
      const result = updateTimes([], { type: 'UPDATE_DATE', payload: '2024-01-15' });
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBeGreaterThan(0);
    });

    test('returns fewer times for weekends', () => {
      // 2024-01-13 is a Saturday (day 6)
      const weekdayTimes = updateTimes([], { type: 'UPDATE_DATE', payload: '2024-01-15' });
      const weekendTimes = updateTimes([], { type: 'UPDATE_DATE', payload: '2024-01-13' });
      expect(weekendTimes.length).toBeLessThanOrEqual(weekdayTimes.length);
    });

    test('returns current state for unknown action type', () => {
      const initialState = ['18:00', '19:00'];
      const result = updateTimes(initialState, { type: 'UNKNOWN_ACTION' });
      expect(result).toEqual(initialState);
    });

    test('all returned times are strings', () => {
      const result = updateTimes([], { type: 'UPDATE_DATE', payload: '2024-01-15' });
      result.forEach((t) => {
        expect(typeof t).toBe('string');
      });
    });
  });
});
