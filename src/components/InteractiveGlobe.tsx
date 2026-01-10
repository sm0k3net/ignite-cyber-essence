import { useEffect, useRef, useState } from "react";
import { MapPin, Building2, Flag, FileCheck } from "lucide-react";

interface GlobeLocation {
  id: string;
  name: string;
  country: string;
  lat: number;
  lng: number;
  project: string;
  icon: React.ReactNode;
}

const InteractiveGlobe = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [rotation, setRotation] = useState(0);
  const [hoveredLocation, setHoveredLocation] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  const locations: GlobeLocation[] = [
    {
      id: "qatar",
      name: "Ближний Восток",
      country: "Катар",
      lat: 25.3,
      lng: 51.2,
      project: "Пентест мобильных приложений",
      icon: <Flag className="w-4 h-4" />,
    },
    {
      id: "usa",
      name: "Северная Америка",
      country: "США",
      lat: 37.8,
      lng: -96.0,
      project: "ISO 27001 подготовка",
      icon: <FileCheck className="w-4 h-4" />,
    },
    {
      id: "belarus",
      name: "Восточная Европа",
      country: "Беларусь",
      lat: 53.9,
      lng: 27.6,
      project: "Комплексный пентест банка",
      icon: <Building2 className="w-4 h-4" />,
    },
  ];

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const size = isMobile ? 280 : 400;
    canvas.width = size;
    canvas.height = size;

    const centerX = size / 2;
    const centerY = size / 2;
    const radius = size / 2 - 20;

    let animationId: number;

    const drawGlobe = (rot: number) => {
      ctx.clearRect(0, 0, size, size);

      // Outer glow
      const glowGradient = ctx.createRadialGradient(centerX, centerY, radius * 0.8, centerX, centerY, radius * 1.3);
      glowGradient.addColorStop(0, "rgba(20, 184, 166, 0.15)");
      glowGradient.addColorStop(1, "rgba(20, 184, 166, 0)");
      ctx.fillStyle = glowGradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius * 1.3, 0, Math.PI * 2);
      ctx.fill();

      // Globe background gradient
      const bgGradient = ctx.createRadialGradient(centerX - radius * 0.3, centerY - radius * 0.3, 0, centerX, centerY, radius);
      bgGradient.addColorStop(0, "rgba(20, 184, 166, 0.15)");
      bgGradient.addColorStop(0.5, "rgba(13, 148, 136, 0.1)");
      bgGradient.addColorStop(1, "rgba(13, 115, 119, 0.05)");
      
      ctx.fillStyle = bgGradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.fill();

      // Globe border
      ctx.strokeStyle = "rgba(20, 184, 166, 0.5)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Draw latitude lines
      ctx.strokeStyle = "rgba(20, 184, 166, 0.15)";
      ctx.lineWidth = 1;
      for (let lat = -60; lat <= 60; lat += 30) {
        const y = centerY - (lat / 90) * radius * 0.85;
        const latRadius = Math.cos((lat * Math.PI) / 180) * radius;
        ctx.beginPath();
        ctx.ellipse(centerX, y, latRadius, latRadius * 0.3, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Draw longitude lines (affected by rotation)
      for (let lng = 0; lng < 360; lng += 30) {
        const adjustedLng = (lng + rot) % 360;
        const lngRad = (adjustedLng * Math.PI) / 180;
        const visible = Math.cos(lngRad) > -0.2;
        
        if (visible) {
          ctx.strokeStyle = `rgba(20, 184, 166, ${0.08 + Math.cos(lngRad) * 0.08})`;
          ctx.beginPath();
          ctx.ellipse(
            centerX + Math.sin(lngRad) * radius * 0.85,
            centerY,
            radius * 0.15 * Math.abs(Math.cos(lngRad)),
            radius * 0.85,
            0,
            0,
            Math.PI * 2
          );
          ctx.stroke();
        }
      }

      // Draw simplified continents
      ctx.fillStyle = "rgba(20, 184, 166, 0.2)";
      
      // Draw location points
      locations.forEach((loc) => {
        const adjustedLng = ((loc.lng + rot) % 360 + 360) % 360;
        const lngRad = ((adjustedLng - 180) * Math.PI) / 180;
        const latRad = (loc.lat * Math.PI) / 180;
        
        const visible = Math.cos(lngRad) > 0;
        
        if (visible) {
          const x = centerX + Math.sin(lngRad) * Math.cos(latRad) * radius * 0.85;
          const y = centerY - Math.sin(latRad) * radius * 0.85;
          const depth = Math.cos(lngRad);
          
          // Glow
          const pointGlow = ctx.createRadialGradient(x, y, 0, x, y, 20);
          pointGlow.addColorStop(0, `rgba(239, 68, 68, ${0.4 * depth})`);
          pointGlow.addColorStop(1, "rgba(239, 68, 68, 0)");
          ctx.fillStyle = pointGlow;
          ctx.beginPath();
          ctx.arc(x, y, 20, 0, Math.PI * 2);
          ctx.fill();
          
          // Point
          const pointSize = hoveredLocation === loc.id ? 8 : 6;
          ctx.fillStyle = hoveredLocation === loc.id ? "#ef4444" : "#f87171";
          ctx.beginPath();
          ctx.arc(x, y, pointSize * depth, 0, Math.PI * 2);
          ctx.fill();
          
          // Pulse ring
          ctx.strokeStyle = `rgba(239, 68, 68, ${0.5 * depth})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(x, y, 12 * depth, 0, Math.PI * 2);
          ctx.stroke();
        }
      });
    };

    const animate = () => {
      setRotation((prev) => (prev + 0.3) % 360);
      animationId = requestAnimationFrame(animate);
    };

    const render = () => {
      drawGlobe(rotation);
      requestAnimationFrame(render);
    };

    animate();
    render();

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [rotation, hoveredLocation, isMobile]);

  return (
    <div className="relative flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16">
      {/* Globe */}
      <div className="relative">
        <canvas 
          ref={canvasRef} 
          className="relative z-10"
          style={{ width: isMobile ? 280 : 400, height: isMobile ? 280 : 400 }}
        />
        
        {/* Center badge */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
          <div className="px-4 py-2 rounded-full bg-card/90 backdrop-blur-sm border border-primary/30 shadow-lg">
            <span className="text-primary font-bold text-lg">5+</span>
            <span className="text-muted-foreground text-sm ml-1">стран</span>
          </div>
        </div>
      </div>
      
      {/* Location cards */}
      <div className="flex flex-col gap-4 w-full max-w-sm">
        {locations.map((loc, index) => (
          <div
            key={loc.id}
            className={`p-4 rounded-2xl bg-card border transition-all duration-300 cursor-pointer ${
              hoveredLocation === loc.id 
                ? 'border-destructive/50 shadow-lg shadow-destructive/10 scale-105' 
                : 'border-border/50 hover:border-primary/30'
            }`}
            onMouseEnter={() => setHoveredLocation(loc.id)}
            onMouseLeave={() => setHoveredLocation(null)}
          >
            <div className="flex items-start gap-3">
              <div className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${
                hoveredLocation === loc.id ? 'bg-destructive/20 text-destructive' : 'bg-primary/10 text-primary'
              } transition-colors`}>
                {loc.icon}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <MapPin className="w-3 h-3 text-destructive" />
                  <span className="text-xs font-medium text-muted-foreground">{loc.name}</span>
                </div>
                <h4 className="font-display font-semibold text-foreground">{loc.country}</h4>
                <p className="text-sm text-muted-foreground mt-1">{loc.project}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InteractiveGlobe;