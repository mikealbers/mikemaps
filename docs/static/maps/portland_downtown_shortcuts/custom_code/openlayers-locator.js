// 1. Set up OpenLayers Geolocation (tracking stays off until button click)
const geolocation = new ol.Geolocation({
  trackingOptions: {
    enableHighAccuracy: true,
  },
  projection: map.getView().getProjection(),
});

// 2. Create the pin feature and blue dot style
const positionFeature = new ol.Feature();
positionFeature.setStyle(
  new ol.style.Style({
    image: new ol.style.Circle({
      radius: 7,
      fill: new ol.style.Fill({ color: '#2A93EE' }),
      stroke: new ol.style.Stroke({ color: '#FFFFFF', width: 2 }),
    }),
  })
);

// 3. Add a vector layer to hold the pin
const userLocationLayer = new ol.layer.Vector({
  source: new ol.source.Vector({
    features: [positionFeature],
  }),
});
map.addLayer(userLocationLayer);

// 4. Move the pin and center the map when a position arrives
let shouldCenter = false;

geolocation.on('change:position', function () {
  const coordinates = geolocation.getPosition();
  positionFeature.setGeometry(coordinates ? new ol.geom.Point(coordinates) : null);

  if (coordinates && shouldCenter) {
    map.getView().animate({ center: coordinates, zoom: 16 });
    shouldCenter = false;
  }
});

// 5. Handle errors (permission denied or unavailable)
geolocation.on('error', function (error) {
  alert('Could not get your location: ' + error.message);
  shouldCenter = false;
});

// 6. Hook up the button click
document.getElementById('locate-btn').addEventListener('click', function () {
  shouldCenter = true;

  if (!geolocation.getTracking()) {
    // First click: start GPS tracking (fires change:position once locked)
    geolocation.setTracking(true);
  } else {
    // Subsequent clicks: re-center immediately if we already have coordinates
    const coordinates = geolocation.getPosition();
    if (coordinates) {
      map.getView().animate({ center: coordinates, zoom: 16 });
      shouldCenter = false;
    }
  }
});