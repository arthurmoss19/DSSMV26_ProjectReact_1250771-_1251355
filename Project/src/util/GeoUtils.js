const EARTH_RADIUS_KM = 6371.0;

function toRadians(degrees) {
  return (degrees * Math.PI) / 180;
}

const GeoUtils = {
  distanceKm(lat1, lon1, lat2, lon2) {
    const dLat = toRadians(lat2 - lat1);
    const dLon = toRadians(lon2 - lon1);

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRadians(lat1)) *
        Math.cos(toRadians(lat2)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return EARTH_RADIUS_KM * c;
  },

  totalDistanceKm(places) {
    if (!places || places.length < 2) {
      return 0;
    }
    let total = 0;
    for (let i = 1; i < places.length; i += 1) {
      const previous = places[i - 1];
      const current = places[i];
      total += GeoUtils.distanceKm(
        previous.latitude,
        previous.longitude,
        current.latitude,
        current.longitude,
      );
    }
    return total;
  },

  formatDistance(km) {
    if (km < 1) {
      return Math.round(km * 1000) + ' m';
    }
    return km.toFixed(1).replace('.', ',') + ' km';
  },

  toApiQuery(latitude, longitude) {
    return Number(latitude).toFixed(5) + ',' + Number(longitude).toFixed(5);
  },

  formatCoordinates(latitude, longitude) {
    return Number(latitude).toFixed(5) + ', ' + Number(longitude).toFixed(5);
  },
};

export default GeoUtils;
