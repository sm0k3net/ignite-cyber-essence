import { useEffect, useRef, useState } from "react";

interface YandexMapProps {
  className?: string;
}

const YandexMap = ({ className = "" }: YandexMapProps) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Load Yandex Maps API
    const script = document.createElement("script");
    script.src = "https://api-maps.yandex.ru/2.1/?apikey=&lang=ru_RU";
    script.async = true;
    
    script.onload = () => {
      // @ts-ignore
      window.ymaps.ready(() => {
        if (mapRef.current && !isLoaded) {
          // @ts-ignore
          const map = new window.ymaps.Map(mapRef.current, {
            center: [53.944145, 27.665964], // Coordinates for проспект Независимости, 169
            zoom: 16,
            controls: ["zoomControl", "fullscreenControl"],
          });

          // Custom placemark
          // @ts-ignore
          const placemark = new window.ymaps.Placemark(
            [53.946549, 27.688115],
            {
              balloonContentHeader: '<span class="font-bold">Exploit.By</span>',
              balloonContentBody: 
                '<div class="text-sm">' +
                '<p class="mb-2">ООО "Сайберити"</p>' +
                '<p>220114 г. Минск</p>' +
                '<p>проспект Независимости, 169</p>' +
                '</div>',
              balloonContentFooter: '<a href="tel:+375259090553" class="text-blue-500">+375 25 909 05 53</a>',
              hintContent: "Exploit.By - Кибербезопасность",
            },
            {
              preset: "islands#darkGreenDotIcon",
              iconColor: "#10B981",
            }
          );

          map.geoObjects.add(placemark);
          map.behaviors.disable("scrollZoom");
          setIsLoaded(true);
        }
      });
    };

    document.head.appendChild(script);

    return () => {
      // Cleanup
      const existingScript = document.querySelector(
        'script[src*="api-maps.yandex.ru"]'
      );
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, [isLoaded]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Loading skeleton */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-card animate-pulse flex items-center justify-center">
          <div className="text-muted-foreground flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-full border-2 border-primary/30 border-t-primary animate-spin" />
            <span className="text-sm">Загрузка карты...</span>
          </div>
        </div>
      )}
      
      {/* Map container */}
      <div
        ref={mapRef}
        className="w-full h-full min-h-[400px] rounded-2xl overflow-hidden"
        style={{
          filter: "saturate(0.8) contrast(1.1)",
        }}
      />
      
      {/* Overlay gradient for style matching */}
      <div className="absolute inset-0 pointer-events-none rounded-2xl border border-primary/20" />
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background/20 to-transparent pointer-events-none rounded-b-2xl" />
    </div>
  );
};

export default YandexMap;
