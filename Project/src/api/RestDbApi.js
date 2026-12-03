import ApiClient from './ApiClient';

function query(value) {
  return '?q=' + encodeURIComponent(value);
}

function withHints(path, queryValue, hints) {
  let url = path + query(queryValue);
  if (hints) {
    url += '&h=' + encodeURIComponent(hints);
  }
  return url;
}

const RestDbApi = {
  getUsers(filter) {
    return ApiClient.get('rest/users' + query(filter));
  },

  createUser(user) {
    return ApiClient.post('rest/users', user.toJson ? user.toJson() : user);
  },

  getTrips(filter, hints) {
    return ApiClient.get(withHints('rest/trips', filter, hints));
  },

  getTrip(id) {
    return ApiClient.get('rest/trips/' + encodeURIComponent(id));
  },

  createTrip(trip) {
    return ApiClient.post('rest/trips', trip.toJson ? trip.toJson() : trip);
  },

  updateTrip(id, trip) {
    return ApiClient.put(
      'rest/trips/' + encodeURIComponent(id),
      trip.toJson ? trip.toJson() : trip,
    );
  },

  deleteTrip(id) {
    return ApiClient.delete('rest/trips/' + encodeURIComponent(id));
  },

  getCategories(filter) {
    return ApiClient.get('rest/categories' + query(filter));
  },

  createCategories(categories) {
    const body = (categories || []).map((category) =>
      category.toJson ? category.toJson() : category,
    );
    return ApiClient.post('rest/categories', body);
  },

  getPlaces(filter, hints) {
    return ApiClient.get(withHints('rest/places', filter, hints));
  },

  getPlace(id) {
    return ApiClient.get('rest/places/' + encodeURIComponent(id));
  },

  createPlace(place) {
    return ApiClient.post('rest/places', place.toJson ? place.toJson() : place);
  },

  updatePlace(id, fields) {
    return ApiClient.patch('rest/places/' + encodeURIComponent(id), fields);
  },

  deletePlace(id) {
    return ApiClient.delete('rest/places/' + encodeURIComponent(id));
  },

  getPhotos(filter, hints) {
    return ApiClient.get(withHints('rest/photos', filter, hints));
  },

  createPhoto(photo) {
    return ApiClient.post('rest/photos', photo.toJson ? photo.toJson() : photo);
  },

  deletePhoto(id) {
    return ApiClient.delete('rest/photos/' + encodeURIComponent(id));
  },

};

export default RestDbApi;
