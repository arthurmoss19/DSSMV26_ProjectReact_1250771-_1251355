import UserRepository from '../repository/UserRepository';
import CategoryController from './CategoryController';

export default class UserController {
  constructor() {
    this.users = new UserRepository();
    this.categories = new CategoryController();
  }

  login(email, password, callback) {
    this.users.login(email, password, {
      onSuccess: user => {
        this.categories.seedDefaultsIfEmpty();
        callback.onSuccess(user);
      },
      onError: message => callback.onError(message),
    });
  }

  register(name, email, password, callback) {
    this.users.register(name, email, password, callback);
  }

  getAll(callback) {
    this.users.getAll(callback);
  }
}
