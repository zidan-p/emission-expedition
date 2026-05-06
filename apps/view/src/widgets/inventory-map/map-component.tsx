import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
// Wajib mengimpor CSS Leaflet agar peta tidak berantakan
import 'leaflet/dist/leaflet.css';

// --- FIX UNTUK ICON MARKER DEFAULT LEAFLET DI REACT ---
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LandPlot, LocateFixed, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Label } from '@/components/ui/label';
import { ButtonGroup } from '@/components/ui/button-group';
import RoutingControl from './routing-control';
import { useGetAllWarehouses } from '@/feature/get-all-warehouses/use-get-all-warehouses';
import { AddWarehouseForm } from '@/feature/add-warehouse/add-warehouse-form';
import { AllWarehousesLists } from '@/feature/get-all-warehouses/all-warehouses-list';
import { ChangeView } from './change-view';
import { useRoutingControl } from './use-routing-control';
import { AllWarehousesListsWithItems } from '@/feature/get-all-warehouses-with-item/all-warehouses-with-item-list';
import { RequestExpeditionRevealer } from '@/feature/request-expedition-item';

let DefaultIcon = L.icon({
  iconUrl: icon as string,
  shadowUrl: iconShadow as string,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;
// ------------------------------------------------------






const LeftBarSection = {
  ADD_WAREHOUSE: 1,
  SHOW_ALL_WAREHOUSE: 2
} as const;

type LeftBarSection = typeof LeftBarSection[keyof typeof LeftBarSection ];

const MapComponent = () => {

  const [selectedPosition, setSelectedPosition] = useState<[number, number] | null>(null);

  const [surfaceTypeIsBlack, setSurfaceTypeIsBlack] = useState<boolean>(false);
  const [isLeftbarOpen, setIsLeftBarOpen] = useState(false);
  const [leftBarSection, setLeftBarSection] = useState<LeftBarSection>();

  const [startPoint] = useState([-7.9826, 112.6308]); // Titik A (Alun-Alun)
  const [endPoint] = useState([-7.9525, 112.6144]);   // Titik B (UB)

  // Koordinat awal (Contoh: Alun-alun Malang)
  const [mapCenter, setMapCenter] =  useState<[number, number]>([-7.983908, 112.621391]);

  
  const { data: warehouses, isPending, error } = useGetAllWarehouses();


  if(isPending) return ("...loading");

  if(error) return ("error....");
  


  const warehouseData = warehouses.map(sensor => [
    sensor.location[0], // latitude
    sensor.location[1], // longitude
  ] as [number, number]);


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
      {/* {JSON.stringify(warehouseData)} */}
      <MapContainer center={mapCenter} zoom={14} style={{ height: "100vh", width: "100%" }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url={urlSurface}
        />

        <ChangeView
          center={mapCenter}
        />
        

        {leftBarSection === LeftBarSection.ADD_WAREHOUSE && <LocationSelector />}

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
                    Set the dimension for the layer.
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
        <RoutingControl point={warehouseData}/>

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
            {leftBarSection === LeftBarSection.ADD_WAREHOUSE && "Pilih Titik Untuk ditambahkan"}
            </CardTitle>

          </CardHeader>
          <CardContent className="flex gap-3">
            <RequestExpeditionRevealer />
            <ButtonGroup>
              <Button 
                size={"lg"}
                onClick={() => {
                  setLeftBarSection(LeftBarSection.ADD_WAREHOUSE)
                  setIsLeftBarOpen(!isLeftbarOpen)
                }}  
              >
                <Plus />
              </Button>
              <Button 
                variant="outline" 
                size={"lg"} 
                onClick={() => {
                  setLeftBarSection(LeftBarSection.SHOW_ALL_WAREHOUSE)
                  setIsLeftBarOpen(!isLeftbarOpen)
                }}
              >
                <LocateFixed  />
                Daftar Gudang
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
        top: 10,
        // top: 80,
        right: "10px",
        // left: '50%',
        // transform: 'translateX(-50%)', 
        zIndex: 1000,
      }}
        className={cn(
          'bg-background p-2 rounded-xl min-w-md transition overflow-y-auto', 
          !isLeftbarOpen && "translate-x-full"
        )}
      >
        {leftBarSection === LeftBarSection.ADD_WAREHOUSE && (
          <AddWarehouseForm selectedPoint={selectedPosition!} />
        )}
        {leftBarSection === LeftBarSection.SHOW_ALL_WAREHOUSE && (
          <>
            <h4 className='text-center mb-4 text-lg font-semibold'>
              Daftar Semua Gudang
            </h4>
            <AllWarehousesListsWithItems
              onSeeWarehouse={(wr) => {
                setMapCenter(wr.location)
              }}
            />
          </>
        )}
      </div>
    </div>
  )
};

export default MapComponent;
