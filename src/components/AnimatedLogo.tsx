import { motion } from "framer-motion";

interface AnimatedLogoProps {
  size?: number;
  className?: string;
}

const AnimatedLogo = ({ size = 120, className = "" }: AnimatedLogoProps) => {
  const strokeWidth = size * 0.04;
  const center = size / 2;
  
  // Create fingerprint arcs with different radii
  const arcs = [
    // Outer arcs
    { r: size * 0.38, startAngle: 180, endAngle: 270, delay: 0 },
    { r: size * 0.38, startAngle: 270, endAngle: 360, delay: 0.1 },
    // Second layer
    { r: size * 0.30, startAngle: 180, endAngle: 270, delay: 0.15 },
    { r: size * 0.30, startAngle: 270, endAngle: 360, delay: 0.2 },
    { r: size * 0.30, startAngle: 0, endAngle: 60, delay: 0.25 },
    // Third layer
    { r: size * 0.22, startAngle: 180, endAngle: 270, delay: 0.3 },
    { r: size * 0.22, startAngle: 270, endAngle: 360, delay: 0.35 },
    { r: size * 0.22, startAngle: 0, endAngle: 90, delay: 0.4 },
    // Inner layer
    { r: size * 0.14, startAngle: 180, endAngle: 270, delay: 0.45 },
    { r: size * 0.14, startAngle: 270, endAngle: 360, delay: 0.5 },
    { r: size * 0.14, startAngle: 0, endAngle: 90, delay: 0.55 },
    { r: size * 0.14, startAngle: 90, endAngle: 180, delay: 0.6 },
    // Center spiral
    { r: size * 0.07, startAngle: 180, endAngle: 270, delay: 0.65 },
    { r: size * 0.07, startAngle: 270, endAngle: 360, delay: 0.7 },
    { r: size * 0.07, startAngle: 0, endAngle: 90, delay: 0.75 },
  ];

  const polarToCartesian = (cx: number, cy: number, r: number, angle: number) => {
    const rad = (angle - 90) * Math.PI / 180;
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad)
    };
  };

  const describeArc = (cx: number, cy: number, r: number, startAngle: number, endAngle: number) => {
    const start = polarToCartesian(cx, cy, r, endAngle);
    const end = polarToCartesian(cx, cy, r, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
    return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`;
  };

  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      {/* Background circle */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background: "linear-gradient(135deg, #22d3ee 0%, #06b6d4 100%)",
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      />
      
      {/* Scanning line effect */}
      <motion.div
        className="absolute left-0 right-0 h-1 rounded-full"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.8), transparent)",
          boxShadow: "0 0 20px rgba(255,255,255,0.6)",
        }}
        initial={{ top: 0, opacity: 0 }}
        animate={{ 
          top: [0, size, 0],
          opacity: [0, 1, 1, 0]
        }}
        transition={{ 
          duration: 2,
          repeat: Infinity,
          ease: "linear",
          repeatDelay: 0.5
        }}
      />
      
      {/* Fingerprint SVG */}
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="absolute inset-0"
      >
        <defs>
          <clipPath id="circleClip">
            <circle cx={center} cy={center} r={size * 0.45} />
          </clipPath>
        </defs>
        
        <g clipPath="url(#circleClip)">
          {arcs.map((arc, index) => {
            const pathD = describeArc(center, center, arc.r, arc.startAngle, arc.endAngle);
            const pathLength = arc.r * Math.PI * ((arc.endAngle - arc.startAngle) / 180);
            
            return (
              <motion.path
                key={index}
                d={pathD}
                stroke="white"
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                fill="none"
                initial={{ 
                  pathLength: 0,
                  opacity: 0 
                }}
                animate={{ 
                  pathLength: 1,
                  opacity: 1 
                }}
                transition={{
                  pathLength: { 
                    duration: 0.6, 
                    delay: arc.delay,
                    ease: "easeInOut"
                  },
                  opacity: { 
                    duration: 0.2, 
                    delay: arc.delay 
                  }
                }}
                style={{
                  filter: "drop-shadow(0 0 2px rgba(255,255,255,0.5))"
                }}
              />
            );
          })}
        </g>
      </svg>
      
      {/* Glow pulse effect */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          boxShadow: "0 0 30px rgba(34, 211, 238, 0.5), 0 0 60px rgba(6, 182, 212, 0.3)",
        }}
        animate={{
          boxShadow: [
            "0 0 30px rgba(34, 211, 238, 0.5), 0 0 60px rgba(6, 182, 212, 0.3)",
            "0 0 50px rgba(34, 211, 238, 0.7), 0 0 80px rgba(6, 182, 212, 0.5)",
            "0 0 30px rgba(34, 211, 238, 0.5), 0 0 60px rgba(6, 182, 212, 0.3)",
          ]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
  );
};

export default AnimatedLogo;