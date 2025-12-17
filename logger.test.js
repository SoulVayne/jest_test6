const { logMessage } = require('./logger');

describe('logMessage with jest.spyOn(console, "log")', () => {
  let consoleSpy;
  let originalLog;

  beforeEach(() => {
    originalLog = console.log;

    consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('console.log вызывается с правильным сообщением для валидного message', () => {
    const result = logMessage('Hello');

    expect(result).toBe('Logged: Hello');
    expect(consoleSpy).toHaveBeenCalledWith('Message: Hello');
  });

  test('console.log вызывается с "Empty message" для пустого message', () => {
    const result = logMessage('');

    expect(result).toBe('Error: No message');
    expect(consoleSpy).toHaveBeenCalledWith('Empty message');
  });

  test('console.log с mockImplementation добавляет префикс "Test:"', () => {
    consoleSpy.mockImplementation((msg) => {
      originalLog(`Test: ${msg}`);
    });

    logMessage('World');

    expect(consoleSpy).toHaveBeenCalledWith('Message: World');
  });
});
