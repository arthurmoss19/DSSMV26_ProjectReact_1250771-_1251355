import InvalidDataException from '../exceptions/InvalidDataException';
export default class Category {
  constructor(name, icon) {
    this._id = null;
    this._name = '';
    this._icon = 'other';
    if (name !== undefined && name !== null) {
      this.name = name;
    }
    if (icon !== undefined && icon !== null) {
      this.icon = icon;
    }
  }

  static fromJson(json) {
    const category = new Category();
    if (!json) {
      return category;
    }
    category._id = json._id || json.id || null;
    category._name = json.name === null || json.name === undefined
      ? ''
      : String(json.name);
    category._icon = json.icon === null || json.icon === undefined
      ? 'other'
      : String(json.icon);
    return category;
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
    if (value === null || value === undefined || String(value).trim() === '') {
      throw new InvalidDataException('Category: nome vazio');
    }
    this._name = String(value).trim();
  }
  get icon() {
    return this._icon || 'other';
  }

  set icon(value) {
    this._icon = value === null || value === undefined ? 'other' : String(value);
  }

  toJson() {
    const json = {
      name: this._name,
      icon: this.icon,
    };
    if (this._id) {
      json._id = this._id;
    }
    return json;
  }

  toString() {
    return this._name;
  }
}
