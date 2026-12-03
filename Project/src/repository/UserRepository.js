import BaseRepository from './BaseRepository';
import RestDbApi from '../api/RestDbApi';
import User from '../model/User';
import PasswordUtils from '../util/PasswordUtils';
import DuplicatedDataException from '../exceptions/DuplicatedDataException';
import InvalidDataException from '../exceptions/InvalidDataException';

export default class UserRepository extends BaseRepository {
  login(email, password, callback) {
    if (!email || String(email).trim() === '' || !password) {
      callback.onError('Preencha o email e a palavra-passe.');
      return;
    }

    const promise = RestDbApi.getUsers(
      this.filter('email', String(email).trim().toLowerCase()),
    ).then(list => (list || []).map(User.fromJson));

    this.enqueue(promise, {
      onSuccess: users => {
        if (!users || users.length === 0) {
          callback.onError('Não existe nenhuma conta com esse email.');
          return;
        }
        const user = users[0];
        if (!PasswordUtils.matches(password, user.passwordHash)) {
          callback.onError('Palavra-passe incorreta.');
          return;
        }
        callback.onSuccess(user);
      },
      onError: message => callback.onError(message),
    });
  }

  register(name, email, password, callback) {
    let user;
    try {
      user = new User(name, email, PasswordUtils.hash(password));
      this.checkPassword(password);
    } catch (error) {
      if (error instanceof InvalidDataException) {
        callback.onError(error.what());
        return;
      }
      throw error;
    }

    const lookup = RestDbApi.getUsers(this.filter('email', user.email)).then(
      list => (list || []).map(User.fromJson),
    );

    this.enqueue(lookup, {
      onSuccess: users => {
        if (users && users.length > 0) {
          callback.onError(
            new DuplicatedDataException(
              'Já existe uma conta com o email ' + user.email,
            ).what(),
          );
          return;
        }
        this.createUser(user, callback);
      },
      onError: message => callback.onError(message),
    });
  }

  getAll(callback) {
    const promise = RestDbApi.getUsers('{}').then(list =>
      (list || []).map(User.fromJson),
    );
    this.enqueue(promise, callback);
  }

  findByEmail(email, callback) {
    const promise = RestDbApi.getUsers(
      this.filter('email', String(email).trim().toLowerCase()),
    ).then(list => (list || []).map(User.fromJson));

    this.enqueue(promise, {
      onSuccess: users => {
        if (!users || users.length === 0) {
          callback.onError(
            'Não existe nenhum utilizador com o email ' + email + '.',
          );
          return;
        }
        callback.onSuccess(users[0]);
      },
      onError: message => callback.onError(message),
    });
  }

  createUser(user, callback) {
    const promise = RestDbApi.createUser(user).then(User.fromJson);
    this.enqueue(promise, callback);
  }

  checkPassword(password) {
    if (!PasswordUtils.isValid(password)) {
      throw new InvalidDataException(
        'A palavra-passe tem de ter pelo menos 6 caracteres.',
      );
    }
  }
}
