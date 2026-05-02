import { useEffect } from "react";
import L from "leaflet";
import "leaflet-routing-machine/dist/leaflet-routing-machine.css";
import "leaflet-routing-machine";
import { useMap } from "react-leaflet";

export interface RoutingControlProps {
  point: [number, number][];
  // start: [number, number], 
  // end: [number, number] 
}

const RoutingControl = (props:  RoutingControlProps) => {
  const map = useMap();

  useEffect(() => {
    if (!map) return;

    // Inisialisasi Routing Machine
    const routingControl = L.Routing.control({
      waypoints:props.point.map(p => L.latLng([p[0], p[1]])),
      routeWhileDragging: true, // Memungkinkan titik digeser secara interaktif
      lineOptions: {
        styles: [{ color: "#3b82f6", weight: 5 }] // Warna garis rute (biru)
      },
      show: false, // Sembunyikan panel instruksi teks (opsional)
      addWaypoints: false, // Cegah user menambahkan titik baru di tengah jalan
      fitSelectedRoutes: true, // Auto-zoom agar rute muat di layar
      showAlternatives: false
    }).addTo(map);

    // Cleanup function untuk menghapus rute jika komponen di-unmount
    return () => map.removeControl(routingControl);
  }, [map, props.point?.length]);

  return null; // Komponen ini tidak merender elemen DOM, hanya memodifikasi peta
};

export default RoutingControl;