const getOpeningHours = require('../src/getOpeningHours');

describe('Testes da função getOpeningHours', () => {
  it('tests empty date and time', () => {
    const actual = getOpeningHours('', '');
    const expected = {
      Tuesday: { open: 8, close: 6 },
      Wednesday: { open: 8, close: 6 },
      Thursday: { open: 10, close: 8 },
      Friday: { open: 10, close: 8 },
      Saturday: { open: 8, close: 10 },
      Sunday: { open: 8, close: 8 },
      Monday: { open: 0, close: 0 },
    };
    expect(actual).toEqual(expected);
  });
  it('tests filled date and time (Monday at 9am)', () => {
    const actual = getOpeningHours('Monday', '09:00-AM');
    const expected = 'The zoo is closed';
    expect(actual).toEqual(expected);
  });
  it('tests filled date and time (Tuesday at 9am)', () => {
    const actual = getOpeningHours('Tuesday', '09:00-AM');
    const expected = 'The zoo is open';
    expect(actual).toEqual(expected);
  });
  it('tests filled date and time (Wednesday at 9pm)', () => {
    const actual = getOpeningHours('Wednesday', '09:00-PM');
    const expected = 'The zoo is closed';
    expect(actual).toEqual(expected);
  });
  it('tests AM and PM abbreviations', () => {
    expect(() => getOpeningHours('Tuesday', '09:00-TM')).toThrow(/^The abbreviation must be 'AM' or 'PM'$/);
  });
  it('tests if the time is a number', () => {
    expect(() => getOpeningHours('Tuesday', 'Ga')).toThrow('The hour should represent a number');
  });
  it('tests if the time is between 0 and 12', () => {
    expect(() => getOpeningHours('Tuesday', '13:00-PM')).toThrow('The hour must be between 0 and 12');
  });
  it('tests if the minutes are between 0 and 59', () => {
    expect(() => getOpeningHours('Tuesday', '09:75-PM')).toThrow('The minutes must be between 0 and 59');
  });
  it('tests if the provided day is valid', () => {
    expect(() => getOpeningHours('Any', '09:00-AM')).toThrow('The day must be valid. Example: Monday');
  });
});
