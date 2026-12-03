const Config = {
  RESTDB_URL: 'https://triptrail-2db.restdb.io/',
  RESTDB_KEY: 'X',
  IMGBB_KEY: 'X',
  POSITIONSTACK_KEY: 'X',
};

export function isKeyMissing(key) {
  if (key === null || key === undefined) {
    return true;
  }
  const value = String(key).trim();
  return value === '' || value.toUpperCase() === 'X';
}

export default Config;
