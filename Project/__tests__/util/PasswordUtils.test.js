import PasswordUtils from '../../src/util/PasswordUtils';

describe('PasswordUtils', () => {
  test('calcula o SHA-256 de "abc"', () => {
    expect(PasswordUtils.hash('abc')).toBe(
      'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad',
    );
  });


