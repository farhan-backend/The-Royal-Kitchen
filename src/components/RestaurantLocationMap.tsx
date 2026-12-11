import React, { useEffect, useState } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  InfoWindow,
  useAdvancedMarkerRef,
  useMap,
} from '@vis.gl/react-google-maps';
import { MapPin, Navigation, ExternalLink } from 'lucide-react';
import {
  buildGoogleMapsDirectionsUrl,
  buildGoogleMapsUrl,
  formatCoordinatesDisplay,
} from '../config/restaurantData';

interface RestaurantLocationMapProps {
  brandName: string;
  verifiedAddress: string;
  latitude: number;
  longitude: number;
  openingHours: string;
  quotaExceeded: boolean;
}

const MapCenterSync: React.FC<{ lat: number; lng: number }> = ({
  lat,
  lng,
}) => {
  const map = useMap();

  useEffect(() => {
    if (!map) return;
    map.panTo({ lat, lng });
  }, [map, lat, lng]);

  return null;
};

interface MarkerWithDetailsProps {
  brandName: string;
  verifiedAddress: string;
  latitude: number;
  longitude: number;
  openingHours: string;
  mapsUrl: string;
  directionsUrl: string;
}

const MarkerWithDetails: React.FC<MarkerWithDetailsProps> = ({
  brandName,
  verifiedAddress,
  latitude,
  longitude,
  openingHours,
  mapsUrl,
  directionsUrl,
}) => {
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  const position = { lat: latitude, lng: longitude };
  const coordsLabel = formatCoordinatesDisplay(latitude, longitude);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={position}
        title={`${brandName} (${coordsLabel})`}
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <Pin
          background="#C89D54"
          borderColor="#0F0E0C"
          glyphColor="#0F0E0C"
          scale={1.15}
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={260}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-[#161512] font-body">
            <p className="font-display text-base font-semibold text-[#161512] leading-tight">
              {brandName}
            </p>
            <p className="text-xs text-[#4A453E] mt-1 tabular-nums">
              {verifiedAddress.trim() ? verifiedAddress : coordsLabel}
            </p>
            <p className="text-[11px] text-[#6E675C] mt-0.5 tabular-nums">
              Hours: {openingHours}
            </p>
            <div className="mt-2.5 flex items-center gap-3 text-xs font-semibold">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#8C6628] hover:underline"
              >
                Get Directions
              </a>
              <span aria-hidden="true" className="text-[#BEB6A6]">
                ·
              </span>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#161512] hover:underline"
              >
                Open Map
              </a>
            </div>
          </div>
        </InfoWindow>
      )}
    </>
  );
};

export const RestaurantLocationMap: React.FC<RestaurantLocationMapProps> = ({
  brandName,
  verifiedAddress,
  latitude,
  longitude,
  openingHours,
  quotaExceeded,
}) => {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const mapsUrl = buildGoogleMapsUrl(latitude, longitude);
  const directionsUrl = buildGoogleMapsDirectionsUrl(latitude, longitude);
  const coordsLabel = formatCoordinatesDisplay(latitude, longitude);

  if (!apiKey || quotaExceeded) {
    return (
      <div className="w-full h-[320px] sm:h-[400px] rounded-xl bg-[#161411] border border-white/10 flex flex-col items-center justify-center p-6 text-center">
        <div className="w-12 h-12 rounded-full bg-[#C89D54]/15 border border-[#C89D54]/40 flex items-center justify-center text-[#C89D54] mb-4">
          <MapPin className="w-6 h-6" />
        </div>
        <h3 className="font-display text-xl font-semibold text-[#FAF7F2]">
          {brandName}
        </h3>
        <p className="text-sm text-[#C2B9A7] mt-1.5 tabular-nums">
          {verifiedAddress.trim() ? verifiedAddress : `GPS Coordinates: ${coordsLabel}`}
        </p>
        <p className="text-xs text-[#8F8778] mt-1 tabular-nums">
          Lat {latitude.toFixed(6)}, Lng {longitude.toFixed(6)}
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-4 py-2.5 rounded-md bg-[#C89D54] hover:bg-[#D7B06A] text-[#0F0E0C] text-xs sm:text-sm font-semibold transition-colors inline-flex items-center gap-2"
          >
            <Navigation className="w-4 h-4 shrink-0" />
            <span>Get Directions</span>
          </a>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-4 py-2.5 rounded-md bg-white/10 hover:bg-white/15 text-[#FAF7F2] border border-white/15 text-xs sm:text-sm font-medium transition-colors inline-flex items-center gap-2"
          >
            <ExternalLink className="w-4 h-4 shrink-0 text-[#C89D54]" />
            <span>View on Google Maps</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full rounded-xl overflow-hidden border border-white/15 bg-[#161411]">
      {/* Explicit height container required to prevent map height collapse */}
      <div className="w-full h-[340px] sm:h-[420px]">
        <APIProvider
          apiKey={apiKey}
          libraries={['marker']}
          language="en"
          region="IN"
        >
          <GoogleMap
            mapId="DEMO_MAP_ID"
            defaultCenter={{ lat: latitude, lng: longitude }}
            defaultZoom={16}
            gestureHandling="cooperative"
            streetViewControl={false}
            mapTypeControl={false}
            fullscreenControl={true}
            zoomControl={true}
            internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
            className="w-full h-full"
          >
            <MapCenterSync lat={latitude} lng={longitude} />
            <MarkerWithDetails
              brandName={brandName}
              verifiedAddress={verifiedAddress}
              latitude={latitude}
              longitude={longitude}
              openingHours={openingHours}
              mapsUrl={mapsUrl}
              directionsUrl={directionsUrl}
            />
          </GoogleMap>
        </APIProvider>
      </div>

      {/* Compact Map Footer Bar with Exact Coordinates & Quick Links */}
      <div className="px-4 sm:px-6 py-3.5 bg-[#1A1814] border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="text-xs sm:text-sm text-[#D8D0C0] tabular-nums">
          <span className="text-[#9E9585]">Exact Location: </span>
          <strong className="font-medium text-[#FAF7F2]">
            {verifiedAddress.trim() ? verifiedAddress : coordsLabel}
          </strong>
          {verifiedAddress.trim() && (
            <span className="text-xs text-[#9E9585] ml-2">({coordsLabel})</span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#E5C17B] hover:underline inline-flex items-center gap-1 whitespace-nowrap"
          >
            <span>View on Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <span aria-hidden="true" className="text-white/20">
            |
          </span>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#FAF7F2] hover:text-[#C89D54] inline-flex items-center gap-1 whitespace-nowrap transition-colors"
          >
            <Navigation className="w-3.5 h-3.5 text-[#C89D54]" />
            <span>Get Directions</span>
          </a>
        </div>
      </div>
    </div>
  );
};
