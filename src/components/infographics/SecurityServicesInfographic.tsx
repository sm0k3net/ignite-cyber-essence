import { Shield, Target, FileSearch, Cloud, Smartphone, Network, Users } from "lucide-react";
import { Link } from "react-router-dom";

const SecurityServicesInfographic = () => {
  const services = [
    { icon: Target, title: "Пентест", color: "primary", href: "/pentest", angle: 0 },
    { icon: Shield, title: "Red Team", color: "destructive", href: "/red-team", angle: 51.4 },
    { icon: FileSearch, title: "Аудит", color: "primary", href: "/audit", angle: 102.8 },
    { icon: Cloud, title: "Облако", color: "primary", href: "/pentest/cloud", angle: 154.2 },
    { icon: Smartphone, title: "Мобильные", color: "primary", href: "/pentest/mobile", angle: 205.6 },
    { icon: Network, title: "Сети", color: "primary", href: "/pentest/network", angle: 257 },
    { icon: Users, title: "Соц. инженерия", color: "accent", href: "/social-engineering", angle: 308.4 },
  ];

  return (
    <div className="relative w-full max-w-lg mx-auto aspect-square">
      {/* Animated outer ring */}
      <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary/20 animate-[spin_60s_linear_infinite]" />
      
      {/* Middle ring with gradient */}
      <div className="absolute inset-8 rounded-full border border-primary/30 bg-gradient-to-br from-primary/5 to-transparent" />
      
      {/* Inner ring */}
      <div className="absolute inset-16 rounded-full border border-primary/40 bg-card/50 backdrop-blur-sm" />
      
      {/* Center shield */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative group">
          {/* Glow effect */}
          <div className="absolute inset-0 rounded-full bg-primary/20 blur-2xl group-hover:blur-3xl transition-all duration-500" />
          
          {/* Shield container */}
          <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 border-2 border-primary/50 flex items-center justify-center shadow-2xl shadow-primary/20">
            <Shield className="w-12 h-12 text-primary" strokeWidth={1.5} />
          </div>
          
          {/* Pulse rings */}
          <div className="absolute inset-0 rounded-full border border-primary/30 animate-ping" style={{ animationDuration: '3s' }} />
          <div className="absolute inset-[-8px] rounded-full border border-primary/20 animate-ping" style={{ animationDuration: '3s', animationDelay: '1s' }} />
        </div>
      </div>
      
      {/* Service nodes */}
      {services.map((service, index) => {
        const radius = 42; // percentage from center
        const angleRad = (service.angle * Math.PI) / 180;
        const x = 50 + radius * Math.cos(angleRad - Math.PI / 2);
        const y = 50 + radius * Math.sin(angleRad - Math.PI / 2);
        
        return (
          <Link
            key={index}
            to={service.href}
            className="absolute group"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              transform: 'translate(-50%, -50%)',
            }}
          >
            {/* Connection line */}
            <svg
              className="absolute pointer-events-none"
              style={{
                width: '200px',
                height: '200px',
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
              }}
            >
              <line
                x1="100"
                y1="100"
                x2="100"
                y2="100"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="4,4"
                className={`text-${service.color}/30`}
              />
            </svg>
            
            {/* Node */}
            <div className="relative">
              {/* Hover glow */}
              <div className={`absolute inset-0 rounded-xl bg-${service.color}/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              
              {/* Icon container */}
              <div className={`relative w-14 h-14 rounded-xl bg-card border-2 border-${service.color}/50 flex items-center justify-center shadow-lg group-hover:shadow-${service.color}/20 group-hover:scale-110 group-hover:border-${service.color} transition-all duration-300`}>
                <service.icon className={`w-6 h-6 text-${service.color}`} />
              </div>
              
              {/* Label */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 whitespace-nowrap">
                <span className="text-xs font-medium text-foreground bg-card/80 backdrop-blur-sm px-2 py-1 rounded-lg border border-border/50 shadow-sm group-hover:border-primary/30 transition-colors">
                  {service.title}
                </span>
              </div>
            </div>
          </Link>
        );
      })}
      
      {/* Decorative particles */}
      {[...Array(12)].map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        const radius = 35 + Math.random() * 15;
        return (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-primary/40 animate-pulse"
            style={{
              left: `${50 + radius * Math.cos(angle)}%`,
              top: `${50 + radius * Math.sin(angle)}%`,
              animationDelay: `${i * 0.2}s`,
            }}
          />
        );
      })}
    </div>
  );
};

export default SecurityServicesInfographic;
