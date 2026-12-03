import CategoryRepository from '../repository/CategoryRepository';

export default class CategoryController {
  constructor() {
    this.categories = new CategoryRepository();
  }

  getAll(callback) {
    this.categories.getAll(callback);
  }

  seedDefaultsIfEmpty() {
    this.categories.seedDefaultsIfEmpty();
  }

  static defaults() {
    return CategoryRepository.defaults();
  }

  static isLocalId(id) {
    return CategoryRepository.isLocalId(id);
  }
}
