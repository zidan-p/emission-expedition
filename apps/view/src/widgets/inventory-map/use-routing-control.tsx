import { useEffect, useMemo, useState } from "react";
import L, { Control } from "leaflet";
import "leaflet-routing-machine/dist/leaflet-routing-machine.css";
import "leaflet-routing-machine";
import { useMap } from "react-leaflet";

export interface RoutingControlProps {
}

export const useRoutingControl = (props:  RoutingControlProps) => {
  const map = useMap();
  const [routingControl, setRoutingControl] = useState<Control>();


  function makeRouting(point: [number, number][]){
    if (!map) return;

    // Inisialisasi Routing Machine
    const routingControl = L.Routing.control({
      waypoints:point.map(p => L.latLng([p[0], p[1]])),
      routeWhileDragging: true, // Memungkinkan titik digeser secara interaktif

      // @ts-ignore
      lineOptions: {
        styles: [{ color: "#3b82f6", weight: 5 }], // Warna garis rute (biru)
        extendToWaypoints: true,
        // missingRouteTolerance: 
      },
      show: false, // Sembunyikan panel instruksi teks (opsional)
      addWaypoints: false, // Cegah user menambahkan titik baru di tengah jalan
      fitSelectedRoutes: true, // Auto-zoom agar rute muat di layar
      showAlternatives: false
    }).addTo(map);

    setRoutingControl(routingControl);
  }

  useEffect(() => {
    // Cleanup function untuk menghapus rute jika komponen di-unmount
    return () => {map.removeControl(routingControl!)};
  }, [map]);

  return {makeRouting}; // Komponen ini tidak merender elemen DOM, hanya memodifikasi peta
};