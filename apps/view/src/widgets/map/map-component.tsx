import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
// Wajib mengimpor CSS Leaflet agar peta tidak berantakan
import 'leaflet/dist/leaflet.css';

// --- FIX UNTUK ICON MARKER DEFAULT LEAFLET DI REACT ---
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
import HeatmapLayer from './heatmap-layer';
import { useGetAllFloodSensor } from '@/feature/get-all-flood-sensor/use-get-all-flood-sensor';
import { MapTools } from './map-tools';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LandPlot, LocateFixed, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { AddFloodSensorForm } from '@/feature/add-flood-sensor/add-flood-sensor-form';
import { Label } from '@/components/ui/label';
import { ButtonGroup } from '@/components/ui/button-group';
import RoutingControl from './routing-control';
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






const LeftBarSection = {
  ADD_FLOOD_SENSOR: 1,
} as const;

type LeftBarSection = typeof LeftBarSection[keyof typeof LeftBarSection ];

const MapComponent = () => {

  const [selectedPosition, setSelectedPosition] = useState<[number, number] | null>(null);

  const [surfaceTypeIsBlack, setSurfaceTypeIsBlack] = useState<boolean>(false);
  const [isLeftbarOpen, setIsLeftBarOpen] = useState(false);
  const [leftBarSection, setLeftBarSection] = useState<LeftBarSection>()

  const [startPoint] = useState([-7.9826, 112.6308]); // Titik A (Alun-Alun)
  const [endPoint] = useState([-7.9525, 112.6144]);   // Titik B (UB)

  // Koordinat awal (Contoh: Alun-alun Malang)
  const mapCenter = [-7.983908, 112.621391] as [number, number];

  
  const { data: floodSensors, loading, error, fetchData } = useGetAllFloodSensor();


  const floodHeatData = floodSensors.map(sensor => [
    sensor.location[0], // latitude
    sensor.location[1], // longitude
    sensor.waterLevel / 2 
  ] as [number, number, number]);


  const LocationSelector = () => {
    useMapEvents({
      click(e) {
        // e.latlng berisi objek { lat, lng } dari titik yang diklik
        setSelectedPosition([e.latlng.lat, e.latlng.lng]);
      },
    });
    return null; // Komponen ini tidak me-render elemen HTML/UI langsung
  };

  const urlSurface = surfaceTypeIsBlack 
    ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
    : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"

  return (
    <div style={{ position: 'relative' }}>
      {/* {JSON.stringify(floodHeatData)} */}
      <MapContainer center={mapCenter} zoom={14} style={{ height: "100vh", width: "100%" }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url={urlSurface}
        />
        
        {/* Heatmap Layer */}
        <HeatmapLayer dataPoints={floodHeatData} />

        {leftBarSection === LeftBarSection.ADD_FLOOD_SENSOR && <LocationSelector />}

        {selectedPosition && (
          <Marker position={selectedPosition}>
            <Popup minWidth={400} maxWidth={600} >
              {/* <b>Titik Dipilih:</b><br />
              Lat: {selectedPosition[0].toFixed(6)}<br />
              Lng: {selectedPosition[1].toFixed(6)} */}
              <div className="grid">
                <div className="">
                  <h4 className="leading-none font-medium text-lg">Posisi</h4>
                  <p className="text-sm pb-3" style={{margin: 0}}>
                    Set the dimensions for the layer.
                  </p>
                </div>
                <div className="grid gap-2">
                  <div className="grid grid-cols-3 items-center gap-4">
                    <Label htmlFor="width">Latitude</Label>
                    {selectedPosition[0].toFixed(6)}
                  </div>
                  <div className="grid grid-cols-3 items-center gap-4">
                    <Label htmlFor="maxWidth">longitude</Label>
                    {selectedPosition[1].toFixed(6)}
                  </div>
                </div>
              </div>
            </Popup>
          </Marker>
        )}

        {/* Memanggil Komponen Pathfinding */}
        <RoutingControl point={floodHeatData as any as [number, number][]}/>

      </MapContainer>

      <div style={{
        position: 'absolute',
        // bottom: '20px',
        bottom: 10,
        // left: 10,
        left: '50%',
        transform: 'translateX(-50%)', 
        zIndex: 1000,
      }}>
        {/* <MapTools 
          onChangaSurface={() => setSurfaceTypeIsBlack(!surfaceTypeIsBlack)}
        /> */}
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle className="text-center">
              {/* Tools */}
            {leftBarSection === LeftBarSection.ADD_FLOOD_SENSOR && "Pilih Titik Untuk ditambahkan"}
            </CardTitle>

          </CardHeader>
          <CardContent className="flex gap-3">
            <ButtonGroup>
              <Button 
                size={"lg"}
                onClick={() => {
                  setLeftBarSection(LeftBarSection.ADD_FLOOD_SENSOR)
                  setIsLeftBarOpen(!isLeftbarOpen)
                }}  
              >
                <Plus />
              </Button>
              <Button 
                variant="outline" 
                size={"lg"} 
              >
                <LocateFixed  />
                Pilih Poin
              </Button>
            </ButtonGroup>
            <Button 
              variant="outline" 
              size={"lg"} 
              onClick={() => {
                setSurfaceTypeIsBlack(!surfaceTypeIsBlack)
                console.log("helloo...")
              }}  
            >
              <LandPlot  />
              Ganti permukaan
            </Button>
          </CardContent>
        </Card>
      </div>

      <div style={{
        position: 'absolute',
        // bottom: '20px',
        bottom: 10,
        // top: 80,
        right: "10px",
        // left: '50%',
        // transform: 'translateX(-50%)', 
        zIndex: 1000,
      }}
        className={cn(
          'bg-background p-2 rounded-xl min-w-md transition', 
          !isLeftbarOpen && "translate-x-full"
        )}
      >
        {leftBarSection === LeftBarSection.ADD_FLOOD_SENSOR && (
          <AddFloodSensorForm 
            selectedPoint={selectedPosition!} 
            onSuccess={()=> {
              fetchData();
            }}  
          />
        )}
      </div>
    </div>
  )
};

export default MapComponent;
