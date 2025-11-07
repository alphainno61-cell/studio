"use client";

import { APIProvider, Map, AdvancedMarker, Pin } from "@vis.gl/react-google-maps";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal } from "lucide-react";

const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "YOUR_GOOGLE_MAPS_API_KEY_IS_MISSING";

type PropertyPosition = {
  lat: number;
  lng: number;
};

type PropertyMapProps = {
  properties: { position: PropertyPosition }[];
  center?: PropertyPosition;
  zoom?: number;
};

export function PropertyMap({ properties, center, zoom = 12 }: PropertyMapProps) {
  if (API_KEY === "YOUR_GOOGLE_MAPS_API_KEY_IS_MISSING") {
    return (
      <div className="h-full w-full bg-muted flex items-center justify-center rounded-lg p-4">
        <Alert>
          <Terminal className="h-4 w-4" />
          <AlertTitle>Developer Notice</AlertTitle>
          <AlertDescription>
            Google Maps API Key is not configured. Please add NEXT_PUBLIC_GOOGLE_MAPS_API_KEY to your environment variables to enable map functionality.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  const mapCenter = center || (properties.length > 0 ? properties[0].position : { lat: 23.8103, lng: 90.4125 });

  return (
    <div className="h-full w-full rounded-lg overflow-hidden">
        <APIProvider apiKey={API_KEY}>
            <Map
                defaultCenter={mapCenter}
                defaultZoom={zoom}
                mapId="cityscape_bd_map"
                gestureHandling={'greedy'}
                disableDefaultUI={true}
            >
                {properties.map((prop, index) => (
                <AdvancedMarker key={index} position={prop.position}>
                    <Pin 
                        background={'hsl(var(--primary))'} 
                        borderColor={'hsl(var(--primary))'} 
                        glyphColor={'hsl(var(--primary-foreground))'} 
                    />
                </AdvancedMarker>
                ))}
            </Map>
        </APIProvider>
    </div>
  );
}
