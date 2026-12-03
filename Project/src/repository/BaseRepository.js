import {ApiError} from '../api/ApiClient';
import Strings from '../util/Strings';

export default class BaseRepository {
  enqueue(promise, callback) {
    promise.then(
      (data) => {
        try {
          if (callback && callback.onSuccess) {
            callback.onSuccess(data);
          }
        } catch (error) {
          if (callback && callback.onError) {
            callback.onError(error.message || Strings.bugReport);
          }
        }
      },
      (error) => {
        if (callback && callback.onError) {
          callback.onError(BaseRepository.httpMessage(error));
        }
      },
    );
  }

  static httpMessage(error) {
    if (error instanceof ApiError) {
      if (error.status === 401 || error.status === 403) {
        return Strings.restDbUnauthorized;
      }
      if (error.status > 0) {
        return Strings.serverError.replace('%s', error.status);
      }
      return Strings.noInternet;
    }
    return Strings.networkError;
  }

  static networkMessage() {
    return Strings.networkError;
  }

  filter(field, value) {
    return JSON.stringify({[field]: value === null || value === undefined ? '' : value});
  }

  orderBy(field, ascending) {
    return JSON.stringify({$orderby: {[field]: ascending ? 1 : -1}});
  }
}
