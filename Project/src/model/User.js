import InvalidDataException from '../exceptions/InvalidDataException';

const EMAIL_PATTERN = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

export default class User {
  constructor(name, email, passwordHash) {
    this._id = null;
    this._name = '';
    this._email = '';
    this._passwordHash = '';
    if (name !== undefined && name !== null) {
      this.name = name;
    }
    if (email !== undefined && email !== null) {
      this.email = email;
    }
    if (passwordHash !== undefined && passwordHash !== null) {
      this.passwordHash = passwordHash;
    }
  }

  static fromJson(json) {
    const user = new User();
    if (!json) {
      return user;
    }
    user._id = json._id || json.id || null;
    user._name =
      json.name === null || json.name === undefined ? '' : String(json.name);
    user._email =
      json.email === null || json.email === undefined
        ? ''
        : String(json.email).trim().toLowerCase();
    user._passwordHash =
      json.passwordHash === null || json.passwordHash === undefined
        ? ''
        : String(json.passwordHash);
    return user;
  }

  get id() {
    return this._id;
  }

  set id(value) {
    this._id = value || null;
  }

  get name() {
    return this._name;
  }

  set name(value) {
    if (!User.isNameValid(value)) {
      throw new InvalidDataException('User: nome inválido "' + value + '"');
    }
    this._name = String(value).trim();
  }

  get email() {
    return this._email;
  }

  set email(value) {
    if (!User.isEmailValid(value)) {
      throw new InvalidDataException('User: email inválido "' + value + '"');
    }
    this._email = String(value).trim().toLowerCase();
  }

  get passwordHash() {
    return this._passwordHash;
  }

  set passwordHash(value) {
    if (value === null || value === undefined || String(value).trim() === '') {
      throw new InvalidDataException('User: passwordHash vazio');
    }
    this._passwordHash = String(value);
  }

  static isNameValid(name) {
    return (
      name !== null && name !== undefined && String(name).trim().length >= 3
    );
  }

  static isEmailValid(email) {
    if (email === null || email === undefined) {
      return false;
    }
    return EMAIL_PATTERN.test(String(email).trim());
  }

  isEqualTo(other) {
    if (!other) {
      return false;
    }
    if (this._id && other.id) {
      return this._id === other.id;
    }
    return this._email !== '' && this._email === other.email;
  }

  toJson() {
    const json = {
      name: this._name,
      email: this._email,
      passwordHash: this._passwordHash,
    };
    if (this._id) {
      json._id = this._id;
    }
    return json;
  }

  toString() {
    return this._name + ' <' + this._email + '>';
  }
}
