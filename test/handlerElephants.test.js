const handlerElephants = require('../src/handlerElephants');

describe('Testes da função HandlerElephants', () => {
  it('should return undefined if no parameter is passed', () => {
    expect(handlerElephants()).toBeUndefined();
  });
  it('should return an error message if a non-string parameter is passed', () => {
    expect(handlerElephants(1.5)).toBe('Parâmetro inválido, é necessário uma string');
  });
  it('should return 5 if the parameter "popularity" is passed', () => {
    expect(handlerElephants('popularity')).toBe(5);
  });
  it('should return 4 if the parameter "count" is passed', () => {
    expect(handlerElephants('count')).toBe(4);
  });
  it('should return an array of elephant names if the parameter "names" is passed', () => {
    expect(handlerElephants('names')).toEqual(['Ilana', 'Orval', 'Bea', 'Jefferson']);
  });
  it('should return 10.5 if the parameter "averageAge" is passed', () => {
    expect(handlerElephants('averageAge')).toBe(10.5);
  });
  it('should return null if an unexpected string parameter is passed', () => {
    expect(handlerElephants('aliá')).toBeNull();
  });
});

// lint
