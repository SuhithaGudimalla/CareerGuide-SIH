import { useEffect, useRef, useState } from "react";

type LatLng = { lat: number; lng: number };

interface CollegeLike {
  id?: string;
  name: string;
  location?: string;
  type?: string;
}

interface MapCollegesProps {
  apiKey: string; // Geoapify key
  selectedCity?: string;
  colleges?: CollegeLike[];
  height?: string;
}

const DEFAULT_CENTER: LatLng = { lat: 20.5937, lng: 78.9629 };

function loadMapLibre() {
  const existingScript = document.querySelector<HTMLScriptElement>("script[data-maplibre]");
  const existingCss = document.querySelector<HTMLLinkElement>("link[data-maplibre-css]");

  const ensureCss = () => {
    if (existingCss) return Promise.resolve();
    return new Promise<void>((resolve, reject) => {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "https://unpkg.com/maplibre-gl@3.6.2/dist/maplibre-gl.css";
      link.setAttribute("data-maplibre-css", "true");
      link.onload = () => resolve();
      link.onerror = () => reject(new Error("Failed to load maplibre CSS"));
      document.head.appendChild(link);
    });
  };

  const ensureScript = () => {
    if ((window as any).maplibregl) return Promise.resolve();
    if (existingScript) {
      return new Promise<void>((resolve, reject) => {
        existingScript.addEventListener("load", () => resolve());
        existingScript.addEventListener("error", () => reject(new Error("Failed to load maplibre GL")));
      });
    }
    return new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://unpkg.com/maplibre-gl@3.6.2/dist/maplibre-gl.js";
      script.async = true;
      script.defer = true;
      script.setAttribute("data-maplibre", "true");
      script.onload = () => resolve();
      script.onerror = () => reject(new Error("Failed to load maplibre GL"));
      document.head.appendChild(script);
    });
  };

  return Promise.all([ensureCss(), ensureScript()]).then(() => undefined);
}

export default function MapColleges({ apiKey, selectedCity, colleges = [], height = "400px" }: MapCollegesProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<any | null>(null);
  const markersRef = useRef<any[]>([]);
  const [mapsReady, setMapsReady] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    setLoadError(null);
    loadMapLibre()
      .then(() => setMapsReady(true))
      .catch((e: unknown) => {
        setLoadError(e instanceof Error ? e.message : "Failed to load map library");
        setMapsReady(false);
      });
  }, [apiKey]);

  const resolveInitialCenter = async (): Promise<LatLng> => {
    const geo = await new Promise<LatLng | null>((resolve) => {
      if (!navigator.geolocation) return resolve(null);
      navigator.geolocation.getCurrentPosition(
        (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        () => resolve(null),
        { enableHighAccuracy: true, timeout: 5000 }
      );
    });
    if (geo) return geo;
    if (mapsReady && selectedCity) {
      try {
        const resp = await fetch(`https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(selectedCity + ", India")}&format=json&apiKey=${apiKey}`);
        const data = await resp.json();
        const r = data?.results?.[0];
        if (r && typeof r.lat === "number" && typeof r.lon === "number") {
          return { lat: r.lat, lng: r.lon };
        }
      } catch {}
    }
    return DEFAULT_CENTER;
  };

  useEffect(() => {
    if (!mapsReady || !containerRef.current) return;
    let cancelled = false;
    (async () => {
      const center = await resolveInitialCenter();
      if (cancelled) return;
      const styleUrl = `https://maps.geoapify.com/v1/styles/osm-bright/style.json?apiKey=${apiKey}`;
      const maplibregl = (window as any).maplibregl;
      mapRef.current = new maplibregl.Map({
        container: containerRef.current!,
        style: styleUrl,
        center: [center.lng, center.lat],
        zoom: 12,
        attributionControl: true,
      });

      if (!colleges || colleges.length === 0) {
        runNearbySearch(center);
      } else {
        updateMarkersForColleges(colleges);
      }
    })();
    return () => { cancelled = true; };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mapsReady]);

  useEffect(() => {
    if (!mapsReady || !mapRef.current) return;
    if (!colleges || colleges.length === 0) {
      const center = mapRef.current.getCenter?.();
      if (center) runNearbySearch({ lat: center.lat, lng: center.lng });
    } else {
      updateMarkersForColleges(colleges);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [colleges?.length, mapsReady]);

  const clearMarkers = () => {
    markersRef.current.forEach((m) => m.remove?.());
    markersRef.current = [];
  };

  const attachMarker = (position: LatLng, title: string, formattedAddress?: string) => {
    if (!mapRef.current) return;
    const maplibregl = (window as any).maplibregl;
    const popup = new maplibregl.Popup({ offset: 24 }).setHTML(
      `<div style="max-width:240px">
        <div style="font-weight:600;margin-bottom:4px">${title}</div>
        ${formattedAddress ? `<div style=\"font-size:12px;color:#666;margin-bottom:8px\">${formattedAddress}</div>` : ""}
        <a href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${position.lat},${position.lng}`)}" target="_blank" rel="noopener noreferrer" style="font-size:13px;color:#2563eb">Get directions</a>
      </div>`
    );
    const marker = new maplibregl.Marker().setLngLat([position.lng, position.lat]).setPopup(popup).addTo(mapRef.current);
    markersRef.current.push(marker);
  };

  const fitToMarkers = () => {
    if (!mapRef.current || markersRef.current.length === 0) return;
    const lngs: number[] = [];
    const lats: number[] = [];
    markersRef.current.forEach((m) => {
      const p = m.getLngLat?.();
      if (!p) return;
      lngs.push(p.lng);
      lats.push(p.lat);
    });
    if (lngs.length === 0) return;
    const minLng = Math.min(...lngs);
    const maxLng = Math.max(...lngs);
    const minLat = Math.min(...lats);
    const maxLat = Math.max(...lats);
    mapRef.current.fitBounds(
      [
        [minLng, minLat],
        [maxLng, maxLat],
      ],
      { padding: 40, animate: true }
    );
  };

  const runNearbySearch = async (center: LatLng) => {
    if (!mapRef.current) return;
    clearMarkers();
    try {
      const url = new URL("https://api.geoapify.com/v2/places");
      url.searchParams.set("categories", "education.university,education.college");
      url.searchParams.set("filter", `circle:${center.lng},${center.lat},8000`);
      url.searchParams.set("bias", `proximity:${center.lng},${center.lat}`);
      url.searchParams.set("limit", "20");
      url.searchParams.set("apiKey", apiKey);
      const resp = await fetch(url.toString());
      const data = await resp.json();
      const features = data?.features || [];
      features.forEach((f: any) => {
        const coords = f?.geometry?.coordinates;
        const props = f?.properties || {};
        if (!coords || coords.length < 2) return;
        attachMarker({ lat: coords[1], lng: coords[0] }, props.name || "College", props.formatted || props.address_line1);
      });
      fitToMarkers();
    } catch {}
  };

  const updateMarkersForColleges = async (items: CollegeLike[]) => {
    if (!mapRef.current) return;
    clearMarkers();
    const suffix = selectedCity ? `, ${selectedCity}, India` : ", India";
    const queries = items
      .filter((c) => !c.type || c.type.toLowerCase().includes("government"))
      .map((c) => `${c.name}${c.location ? ", " + c.location : suffix}`);

    await Promise.all(
      queries.map(async (q) => {
        try {
          const resp = await fetch(`https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(q)}&format=json&apiKey=${apiKey}`);
          const data = await resp.json();
          const r = data?.results?.[0];
          if (r && typeof r.lat === "number" && typeof r.lon === "number") {
            attachMarker({ lat: r.lat, lng: r.lon }, r.name || q, r.formatted);
          }
        } catch {}
      })
    );
    fitToMarkers();
  };

  return (
    <div className="w-full rounded-lg overflow-hidden border relative bg-muted/10" style={{ height }}>
      {!mapsReady && !loadError && (
        <div className="absolute inset-0 flex items-center justify-center text-sm text-muted-foreground">
          Loading map...
        </div>
      )}
      {loadError && (
        <div className="absolute inset-0 flex items-center justify-center text-sm text-destructive">
          {loadError}
        </div>
      )}
      <div ref={containerRef} style={{ width: "100%,", height: "100%" }} />
    </div>
  );
}


