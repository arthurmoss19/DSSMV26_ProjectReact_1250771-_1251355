import AsyncStorage from '@react-native-async-storage/async-storage';

const PREFERENCES = 'triptrail_session';
const KEY_USER_ID = 'userId';
const KEY_USER_NAME = 'userName';
const KEY_USER_EMAIL = 'userEmail';

const SessionManager = {
  async save(user) {
    if (!user || !user.id) {
      return;
    }
    await AsyncStorage.multiSet([
      [KEY_USER_ID, String(user.id)],
      [KEY_USER_NAME, user.name || ''],
      [KEY_USER_EMAIL, user.email || ''],
    ]);
  },

  async clear() {
    await AsyncStorage.multiRemove([KEY_USER_ID, KEY_USER_NAME, KEY_USER_EMAIL]);
  },

  async restore() {
    const values = await AsyncStorage.multiGet([
      KEY_USER_ID,
      KEY_USER_NAME,
      KEY_USER_EMAIL,
    ]);
    const data = {};
    values.forEach(([key, value]) => {
      data[key] = value;
    });
    if (!data[KEY_USER_ID]) {
      return null;
    }
    return {
      userId: data[KEY_USER_ID],
      userName: data[KEY_USER_NAME] || '',
      userEmail: data[KEY_USER_EMAIL] || '',
    };
  },
};

export {PREFERENCES, KEY_USER_ID, KEY_USER_NAME, KEY_USER_EMAIL};
export default SessionManager;
