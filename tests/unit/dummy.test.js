describe('dummy unit tests (delete once real tests exist)', () => {
  test('adds two numbers', () => {
    expect(1 + 2).toBe(3);
  });

  test('runs as an ES module', () => {
    expect(typeof import.meta.url).toBe('string');
    expect(import.meta.url.startsWith('file:')).toBe(true);
  });
});
