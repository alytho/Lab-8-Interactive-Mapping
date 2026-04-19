var map = L.map('map', {
  center: [35.84557, -90.68105],
  zoom: 20,
});


// Search Addresses
L.Control.geocoder({
  defaultMarkGeocode: false
})
  .on('markgeocode', function(e) {
    map.fitBounds(e.geocode.bbox);
  })
  .addTo(map);

map.locate({ setView: true, maxZoom: 18 });

map.on('locationfound', function(e) {
  L.marker(e.latlng).addTo(map)
    .bindPopup("You are here").openPopup();
});


//Scale bar
L.control.scale().addTo(map);

// --- Basemap options ---
var Satellite = L.tileLayer(
  'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
  { attribution: 'Tiles © Esri' }
);

var CartoLight = L.tileLayer(
  'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
  { attribution: '&copy; OpenStreetMap contributors & CARTO' }
);

var CartoDark = L.tileLayer(
  'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
  { attribution: '&copy; OpenStreetMap contributors & CARTO' }
);

var StamenTerrain = L.tileLayer(
  'https://stamen-tiles.a.ssl.fastly.net/terrain/{z}/{x}/{y}.jpg',
  { attribution: 'Map tiles by Stamen Design — Data © OpenStreetMap' }
);


var EsriTopo = L.tileLayer(
  'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
  { attribution: 'Tiles © Esri' }
);

var EsriSat = L.tileLayer(
  'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
  { attribution: 'Tiles © Esri' }
);

// Default basemap
Satellite.addTo(map);

// You can add or remove basemaps here. A button will appear top right of map to toggle.
var baseMaps = {
  "Satellite (Esri)": EsriSat,
  "CARTO Light": CartoLight,
  "CARTO Dark": CartoDark,
  "Stamen Terrain": StamenTerrain,
  "Esri Topo": EsriTopo
};

L.control.layers(baseMaps).addTo(map);


//// adding shapes to the map


// Make a simple circle
var circle = L.circle([35.84586, -90.68237], {
    color: 'red',
    fillColor: '#f03',
    fillOpacity: 0.5,
    radius: 15
}).addTo(map).bindPopup("JJ Wings");

// Make a shape
var polygon = L.geoJSON({
  "type": "FeatureCollection",
  "features":[
    {
      "type": "Feature",
      "properties": {},
      "geometry": {
        "coordinates": [
          [
            [
              -90.67974506330327,
              35.84560093586322
            ],
            [
              -90.67986084407737,
              35.84528354596341
            ],
            [
              -90.67977453477312,
              35.844991750902366
            ],
            [
              -90.67961665189854,
              35.8450275854411
            ],
            [
              -90.6796840152582,
              35.84525283074433
            ],
            [
              -90.67959770595397,
              35.84526989475637
            ],
            [
              -90.67960402126859,
              35.84517774904765
            ],
            [
              -90.67944192818472,
              35.84517262983873
            ],
            [
              -90.67941666692481,
              35.845438828277366
            ],
            [
              -90.6795871804287,
              35.84544394746962
            ],
            [
              -90.67959981105864,
              35.84535350836208
            ],
            [
              -90.67967769994357,
              35.84535692116049
            ],
            [
              -90.6795829702187,
              35.84556680797789
            ],
            [
              -90.67966506931364,
              35.8455821655284
            ],
            [
              -90.67965454378837,
              35.84559922946957
            ],
            [
              -90.67970717141345,
              35.845614587013245
            ],
            [
              -90.67972190714804,
              35.84559411028731
            ],
            [
              -90.67974506330327,
              35.84560093586322
            ]
          ]
        ],
        "type": "Polygon"
      }
    }
  ]
}).addTo(map).bindPopup("Kay's Residence Hall");



