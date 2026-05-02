import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
// Wajib mengimpor CSS Leaflet agar peta tidak berantakan
import 'leaflet/dist/leaflet.css';

// --- FIX UNTUK ICON MARKER DEFAULT LEAFLET DI REACT ---
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
import HeatmapLayer from './heatmap-layer';
// import { FloodSensor } from '@/entities/flood-sensor';
// import { useGetAllFloodSensor } from '@/feature/get-all-flood-sensor/use-get-all-flood-sensor';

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
  
  // const { data: floodSensors, loading, error, fetchData } = useGetAllFloodSensor();

  // 1. Tambahkan State untuk menyimpan titik koordinat yang diklik pengguna
  const [selectedPosition, setSelectedPosition] = useState<[number, number] | null>(null);

  // Data mockup sementara (agar kode tidak error jika hook di-comment)
  const floodSensors = [
    { location: [-7.9839, 112.6213], waterLevel: 1.5 },
    { location: [-7.9850, 112.6220], waterLevel: 0.8 }
  ];

  const floodHeatData = floodSensors.map(sensor => [
    sensor.location[0], // latitude
    sensor.location[1], // longitude
    sensor.waterLevel / 2 
  ] as [number, number, number]);

  // 2. Buat Komponen Event Listener untuk Peta
  // Komponen ini bertugas mendeteksi klik (atau interaksi lain) pada map
  const LocationSelector = () => {
    useMapEvents({
      click(e) {
        // e.latlng berisi objek { lat, lng } dari titik yang diklik
        setSelectedPosition([e.latlng.lat, e.latlng.lng]);
      },
    });
    return null; // Komponen ini tidak me-render elemen HTML/UI langsung
  };

  return (
    <div style={{ position: 'relative' }}>
      <MapContainer center={mapCenter} zoom={14} style={{ height: "100vh", width: "100%" }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {/* Heatmap Layer */}
        <HeatmapLayer dataPoints={floodHeatData} />

        {/* 3. Masukkan komponen pendeteksi klik ke dalam MapContainer */}
        <LocationSelector />

        {/* 4. Render Marker baru jika pengguna sudah mengklik titik di peta */}
        {selectedPosition && (
          <Marker position={selectedPosition}>
            <Popup>
              <b>Titik Dipilih:</b><br />
              Lat: {selectedPosition[0].toFixed(6)}<br />
              Lng: {selectedPosition[1].toFixed(6)}
            </Popup>
          </Marker>
        )}
      </MapContainer>

      {/* 5. (Opsional) Panel informasi melayang (floating UI) agar UX lebih baik */}
      {selectedPosition && (
        <div style={{
          position: 'absolute',
          bottom: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 1000,
          background: 'white',
          padding: '12px 24px',
          borderRadius: '8px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          display: 'flex',
          gap: '16px',
          alignItems: 'center'
        }}>
          <div>
            <span style={{ fontSize: '12px', color: '#666', display: 'block' }}>Koordinat Terpilih:</span>
            <span style={{ fontWeight: 'bold' }}>
              {selectedPosition[0].toFixed(5)}, {selectedPosition[1].toFixed(5)}
            </span>
          </div>
          <button 
            style={{ padding: '8px 16px', background: '#3b82f6', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
            onClick={() => alert(`Simpan titik: ${selectedPosition}`)}
          >
            Gunakan Titik Ini
          </button>
        </div>
      )}
    </div>
  )
};

export default MapComponent;