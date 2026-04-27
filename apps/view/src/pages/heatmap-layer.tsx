import { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet.heat'; // Ini akan otomatis menambahkan fungsi L.heatLayer ke objek L

const HeatmapLayer = ({ dataPoints }: { dataPoints: [number, number, number][] }) => {
  const map = useMap(); // Mengambil instance peta yang sedang aktif

  useEffect(() => {
    if (!map) return;

    // Membuat layer heatmap
    // dataPoints harus berbentuk array of arrays: [[lat, lng, intensity], ...]
    const heatLayer = L.heatLayer(dataPoints, {
      radius: 30,       // Ukuran radius tiap titik (semakin besar semakin menyatu)
      blur: 20,         // Tingkat keburaman tepi titik
      maxZoom: 15,      // Zoom maksimal di mana titik memiliki intensitas maksimal
      max: 1.0,         // Nilai intensitas maksimal (default 1.0)
      // Kustomisasi warna (Cocok untuk tema banjir: Biru -> Ungu -> Merah)
      gradient: { 
        0.4: 'blue', 
        0.6: 'cyan', 
        0.7: 'lime', 
        0.8: 'yellow', 
        1.0: 'red' 
      }
    });

    // Menambahkan layer ke peta
    heatLayer.addTo(map);

    // Fungsi cleanup: Hapus layer jika data berubah atau komponen ditutup
    // Ini mencegah memori bocor (memory leak) dan layer yang menumpuk
    return () => {
      map.removeLayer(heatLayer);
    };
  }, [map, dataPoints]); // Akan merender ulang jika dataPoints berubah

  return null; // Komponen ini tidak merender elemen HTML, hanya memanipulasi DOM Leaflet
};

export default HeatmapLayer;