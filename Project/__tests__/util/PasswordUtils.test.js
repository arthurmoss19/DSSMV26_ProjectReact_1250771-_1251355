import PasswordUtils from '../../src/util/PasswordUtils';

describe('PasswordUtils', () => {
  test('calcula o SHA-256 de "abc"', () => {
    expect(PasswordUtils.hash('abc')).toBe(
      'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad',
    );
  });

  test('calcula o SHA-256 de "password"', () => {
    expect(PasswordUtils.hash('password')).toBe(
      '5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8',
    );
  });

  test('lida com acentos (UTF-8)', () => {
    expect(PasswordUtils.hash('palavra-passe-çãõ')).toHaveLength(64);
  });

  test('compara hashes ignorando maiúsculas', () => {
    const hash = PasswordUtils.hash('segredo123');
    expect(PasswordUtils.matches('segredo123', hash)).toBe(true);
    expect(PasswordUtils.matches('segredo123', hash.toUpperCase())).toBe(true);
    expect(PasswordUtils.matches('errada', hash)).toBe(false);
  });

  test('valida o comprimento mínimo de 6 caracteres', () => {
    expect(PasswordUtils.isValid('12345')).toBe(false);
    expect(PasswordUtils.isValid('123456')).toBe(true);
  });
});
