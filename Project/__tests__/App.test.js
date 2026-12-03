jest.mock('@react-native-async-storage/async-storage', () => ({
  __esModule: true,
  default: {
    multiSet: jest.fn(async () => null),
    multiGet: jest.fn(async () => []),
    multiRemove: jest.fn(async () => null),
  },
}));

jest.mock('react-native-safe-area-context', () =>
  require('react-native-safe-area-context/jest/mock').default,
);

jest.mock('@react-native-community/geolocation', () => ({
  __esModule: true,
  default: {
    setRNConfiguration: jest.fn(),
    getCurrentPosition: jest.fn(),
  },
}));

jest.mock('react-native-image-picker', () => ({
  launchCamera: jest.fn(),
  launchImageLibrary: jest.fn(),
}));

import React from 'react';
import renderer, {act} from 'react-test-renderer';
import App from '../App';

describe('App (Flux)', () => {
  test('arranca sem sessão e mostra o ecrã de entrada', async () => {
    let tree;
    await act(async () => {
      tree = renderer.create(<App />);
    });

    const text = JSON.stringify(tree.toJSON());

    expect(text).toContain('TripTrail');
    expect(text).toContain('Entrar');
    expect(text).toContain('Criar conta');
    expect(text).toContain('Bem-vindo ao TripTrail');

    tree.unmount();
  });
});
