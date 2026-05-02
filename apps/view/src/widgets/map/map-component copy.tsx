import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
// Wajib mengimpor CSS Leaflet agar peta tidak berantakan
import 'leaflet/dist/leaflet.css';

// --- FIX UNTUK ICON MARKER DEFAULT LEAFLET DI REACT ---
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
import HeatmapLayer from './heatmap-layer';
import { FloodSensor } from '@/entities/flood-sensor';
import { useGetAllFloodSensor } from '@/feature/get-all-flood-sensor/use-get-all-flood-sensor';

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
  
  const { data: floodSensors, loading, error, fetchData } = useGetAllFloodSensor();



  const floodHeatData = floodSensors.map(sensor => [
    sensor.location[0], // latitude
    sensor.location[1], // longitude
    sensor.waterLevel / 2 // Normalisasi water level untuk heatmap (misal: max 2 meter)
  ] as [number, number, number]);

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

};

export default MapComponent;