import { useEffect } from "react";
import { useMap } from "react-leaflet";



export interface ChangeViewprops { 
  center: [number, number], 
  zoom?: number  
}

export function ChangeView(props: ChangeViewprops) {
  const map = useMap();
  useEffect(() => {
    // flyTo provides a smooth animation to the new focus
    map.flyTo(props?.center, props?.zoom);
  }, [props.center, props.zoom, map]);

  return null;
}