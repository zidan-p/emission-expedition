import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
// Wajib mengimpor CSS Leaflet agar peta tidak berantakan
import 'leaflet/dist/leaflet.css';

// --- FIX UNTUK ICON MARKER DEFAULT LEAFLET DI REACT ---
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
import HeatmapLayer from './heatmap-layer';

let DefaultIcon = L.icon({
    iconUrl: icon as string,
    shadowUrl: iconShadow as string,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;
// ------------------------------------------------------

const MapComponent = () => {
  // Koordinat awal (Contoh: Alun-alun Malang)
  const mapCenter = [-7.983908, 112.621391] as [number, number];
  
  // // Data simulasi titik sensor banjir
  // const floodSensors = [
  //   { id: 1, pos: [-7.9810, 112.6250], status: "Aman", waterLevel: "10 cm" },
  //   { id: 2, pos: [-7.9850, 112.6180], status: "Waspada", waterLevel: "45 cm" },
  // ];

  const floodHeatData = [
    [-7.9810, 112.6250, 0.2], // Area utara, genangan ringan
    [-7.9815, 112.6255, 0.4],
    [-7.9850, 112.6180, 0.9], // Area barat, banjir parah (intensitas tinggi)
    [-7.9855, 112.6185, 1.0],
    [-7.9845, 112.6175, 0.8],
    [-7.9880, 112.6220, 0.5]  // Area selatan, banjir sedang
  ] as [number, number, number][];

  return (
    <MapContainer center={mapCenter} zoom={14} style={{ height: "100vh", width: "100%" }}>
      <TileLayer
        // attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        // // Opsional: Gunakan peta bernuansa gelap (Dark Mode) agar heatmap lebih menyala
        // url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" 

        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      
      {/* Masukkan HeatmapLayer dan lempar datanya ke dalam props */}
      <HeatmapLayer dataPoints={floodHeatData} />

    </MapContainer>
  )

  return (
    // MapContainer wajib memiliki style height agar peta bisa dirender
    <MapContainer center={mapCenter} zoom={14} style={{ height: "100vh", width: "100%" }}>
      
      {/* TileLayer adalah penyedia gambar peta dasar (Base Map). Kita gunakan OpenStreetMap yang gratis */}
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* Melakukan mapping data array menjadi Marker di atas peta */}
      {floodSensors.map((sensor) => (
        <Marker key={sensor.id} position={sensor.pos as [number, number]}>
          <Popup>
            <strong>Sensor #{sensor.id}</strong><br/>
            Status: {sensor.status}<br/>
            Tinggi Air: {sensor.waterLevel}
          </Popup>
        </Marker>
      ))}

    </MapContainer>
  );
};

export default MapComponent;