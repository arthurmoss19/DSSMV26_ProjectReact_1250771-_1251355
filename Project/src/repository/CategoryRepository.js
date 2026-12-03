import BaseRepository from './BaseRepository';
import RestDbApi from '../api/RestDbApi';
import Category from '../model/Category';

const LOCAL_ID_PREFIX = 'default_cat_';

const DEFAULT_NAMES = [
  'Restaurante',
  'Monumento',
  'Natureza',
  'Alojamento',
  'Praia',
  'Museu',
  'Outro',
];

const DEFAULT_ICONS = [
  'restaurant',
  'monument',
  'nature',
  'lodging',
  'beach',
  'museum',
  'other',
];

export default class CategoryRepository extends BaseRepository {
  getAll(callback) {
    const promise = RestDbApi.getCategories('{}')
      .then(list => {
        if (Array.isArray(list) && list.length > 0) {
          return list;
        }
        return RestDbApi.createCategories(CategoryRepository.seedList()).then(
          () => RestDbApi.getCategories('{}'),
        );
      })
      .then(list => (list || []).map(Category.fromJson));
    this.enqueue(promise, callback);
  }

  seedDefaultsIfEmpty() {
    RestDbApi.getCategories('{}')
      .then(list => {
        if (Array.isArray(list) && list.length > 0) {
          return null;
        }
        return RestDbApi.createCategories(CategoryRepository.seedList());
      })
      .catch(() => null);
  }

  static seedList() {
    return DEFAULT_NAMES.map(
      (name, index) => new Category(name, DEFAULT_ICONS[index]),
    );
  }

  static defaults() {
    return DEFAULT_NAMES.map((name, index) => {
      const category = new Category(name, DEFAULT_ICONS[index]);
      category.id = LOCAL_ID_PREFIX + index;
      return category;
    });
  }

  static isLocalId(id) {
    return typeof id === 'string' && id.startsWith(LOCAL_ID_PREFIX);
  }
}
