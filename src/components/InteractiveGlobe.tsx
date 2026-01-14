import { useState } from "react";
import { MapPin, Building2, Flag, FileCheck, Globe } from "lucide-react";

interface GlobeLocation {
  id: string;
  name: string;
  country: string;
  lat: number;
  lng: number;
  project: string;
  icon: React.ReactNode;
  // SVG map coordinates (pre-calculated for performance)
  x: number;
  y: number;
}

const InteractiveGlobe = () => {
  const [hoveredLocation, setHoveredLocation] = useState<string | null>(null);

  const locations: GlobeLocation[] = [
    {
      id: "qatar",
      name: "Ближний Восток",
      country: "Катар",
      lat: 25.3,
      lng: 51.2,
      project: "Пентест мобильных приложений",
      icon: <Flag className="w-4 h-4" />,
      x: 564,
      y: 215,
    },
    {
      id: "usa",
      name: "Северная Америка",
      country: "США",
      lat: 37.8,
      lng: -96.0,
      project: "ISO 27001 подготовка",
      icon: <FileCheck className="w-4 h-4" />,
      x: 160,
      y: 165,
    },
    {
      id: "belarus",
      name: "Восточная Европа",
      country: "Беларусь",
      lat: 53.9,
      lng: 27.6,
      project: "Комплексный пентест банка",
      icon: <Building2 className="w-4 h-4" />,
      x: 510,
      y: 125,
    },
  ];

  return (
    <div className="relative flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12">
      {/* Map Container */}
      <div className="relative w-full max-w-2xl">
        {/* Decorative background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5 rounded-3xl" />
        
        {/* SVG World Map */}
        <div className="relative p-4 md:p-8">
          <svg
            viewBox="0 0 800 450"
            className="w-full h-auto"
            style={{ filter: 'drop-shadow(0 4px 20px rgba(20, 184, 166, 0.1))' }}
          >
            <defs>
              <linearGradient id="mapGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.2" />
                <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.05" />
              </linearGradient>
              <linearGradient id="pulseGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="hsl(var(--destructive))" stopOpacity="1" />
                <stop offset="100%" stopColor="hsl(var(--destructive))" stopOpacity="0.3" />
              </linearGradient>
              <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>

            {/* World Map - Simplified continent paths */}
            <g fill="url(#mapGradient)" stroke="hsl(var(--primary))" strokeWidth="1" strokeOpacity="0.3">
              {/* North America */}
              <path d="M45,80 L120,55 L185,65 L230,95 L245,140 L260,165 L240,180 L220,195 L180,195 L145,205 L125,190 L100,175 L80,155 L60,130 L45,110 Z" />
              
              {/* South America */}
              <path d="M180,230 L210,235 L240,280 L250,320 L240,365 L220,400 L190,420 L160,395 L155,350 L165,300 L170,260 Z" />
              
              {/* Europe */}
              <path d="M380,70 L420,60 L460,65 L490,80 L510,95 L520,120 L510,145 L480,155 L440,150 L400,135 L380,115 L375,90 Z" />
              
              {/* Africa */}
              <path d="M400,170 L440,165 L485,180 L520,210 L530,260 L520,320 L490,365 L450,380 L410,365 L390,320 L380,270 L385,220 L395,185 Z" />
              
              {/* Asia */}
              <path d="M520,55 L600,45 L680,60 L740,90 L760,130 L755,170 L720,190 L680,195 L640,185 L590,180 L550,160 L530,130 L520,95 Z" />
              
              {/* Middle East */}
              <path d="M520,155 L570,145 L590,165 L580,195 L550,210 L520,200 L515,175 Z" />
              
              {/* Australia */}
              <path d="M660,290 L720,280 L760,300 L770,340 L750,375 L710,385 L665,370 L650,335 L655,305 Z" />
              
              {/* Southeast Asia */}
              <path d="M620,190 L660,185 L700,200 L720,225 L700,255 L665,260 L630,245 L615,220 Z" />
            </g>

            {/* Grid lines */}
            <g stroke="hsl(var(--primary))" strokeWidth="0.5" strokeOpacity="0.1">
              {/* Horizontal lines */}
              {[75, 150, 225, 300, 375].map((y) => (
                <line key={`h-${y}`} x1="0" y1={y} x2="800" y2={y} />
              ))}
              {/* Vertical lines */}
              {[100, 200, 300, 400, 500, 600, 700].map((x) => (
                <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="450" />
              ))}
            </g>

            {/* Connection lines between points */}
            <g stroke="hsl(var(--primary))" strokeWidth="1" strokeOpacity="0.3" strokeDasharray="4 4">
              <line x1={locations[0].x} y1={locations[0].y} x2={locations[2].x} y2={locations[2].y} />
              <line x1={locations[1].x} y1={locations[1].y} x2={locations[2].x} y2={locations[2].y} />
            </g>

            {/* Location markers */}
            {locations.map((loc) => {
              const isHovered = hoveredLocation === loc.id;
              return (
                <g
                  key={loc.id}
                  onMouseEnter={() => setHoveredLocation(loc.id)}
                  onMouseLeave={() => setHoveredLocation(null)}
                  style={{ cursor: 'pointer' }}
                >
                  {/* Outer pulse ring */}
                  <circle
                    cx={loc.x}
                    cy={loc.y}
                    r={isHovered ? 25 : 20}
                    fill="none"
                    stroke="hsl(var(--destructive))"
                    strokeWidth="2"
                    strokeOpacity={isHovered ? 0.6 : 0.3}
                    className="transition-all duration-300"
                  >
                    <animate
                      attributeName="r"
                      values={isHovered ? "20;30;20" : "16;22;16"}
                      dur="2s"
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="stroke-opacity"
                      values={isHovered ? "0.6;0.1;0.6" : "0.3;0.05;0.3"}
                      dur="2s"
                      repeatCount="indefinite"
                    />
                  </circle>

                  {/* Glow effect */}
                  <circle
                    cx={loc.x}
                    cy={loc.y}
                    r={isHovered ? 16 : 12}
                    fill="hsl(var(--destructive))"
                    fillOpacity={isHovered ? 0.3 : 0.15}
                    filter="url(#glow)"
                    className="transition-all duration-300"
                  />

                  {/* Main dot */}
                  <circle
                    cx={loc.x}
                    cy={loc.y}
                    r={isHovered ? 10 : 7}
                    fill="hsl(var(--destructive))"
                    stroke="hsl(var(--background))"
                    strokeWidth="2"
                    className="transition-all duration-300"
                  />

                  {/* Inner highlight */}
                  <circle
                    cx={loc.x - 2}
                    cy={loc.y - 2}
                    r={isHovered ? 3 : 2}
                    fill="white"
                    fillOpacity="0.6"
                    className="transition-all duration-300"
                  />
                </g>
              );
            })}
          </svg>

          {/* Center badge */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
            <div className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-card/95 backdrop-blur-md border border-primary/30 shadow-xl shadow-primary/10">
              <Globe className="w-5 h-5 text-primary" />
              <span className="text-primary font-bold text-xl">5+</span>
              <span className="text-muted-foreground text-sm font-medium">стран</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Location cards */}
      <div className="flex flex-col gap-4 w-full max-w-sm">
        <h3 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2 flex items-center gap-2">
          <MapPin className="w-4 h-4" />
          География проектов
        </h3>
        
        {locations.map((loc, index) => (
          <div
            key={loc.id}
            className={`relative p-5 rounded-2xl bg-card/80 backdrop-blur-sm border transition-all duration-300 cursor-pointer overflow-hidden ${
              hoveredLocation === loc.id 
                ? 'border-destructive/50 shadow-xl shadow-destructive/10 scale-[1.02]' 
                : 'border-border/50 hover:border-primary/30 hover:shadow-lg'
            }`}
            onMouseEnter={() => setHoveredLocation(loc.id)}
            onMouseLeave={() => setHoveredLocation(null)}
          >
            {/* Index number */}
            <div className="absolute top-4 right-4 text-6xl font-bold text-foreground/[0.03] leading-none">
              {index + 1}
            </div>
            
            <div className="flex items-start gap-4 relative">
              <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${
                hoveredLocation === loc.id 
                  ? 'bg-gradient-to-br from-destructive/20 to-destructive/5 text-destructive' 
                  : 'bg-gradient-to-br from-primary/20 to-primary/5 text-primary'
              } transition-colors duration-300`}>
                {loc.icon}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`w-2 h-2 rounded-full ${
                    hoveredLocation === loc.id ? 'bg-destructive' : 'bg-primary'
                  } transition-colors`} />
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{loc.name}</span>
                </div>
                <h4 className="font-display font-bold text-lg text-foreground">{loc.country}</h4>
                <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{loc.project}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InteractiveGlobe;
