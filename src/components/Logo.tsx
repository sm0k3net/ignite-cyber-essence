import exploitbyLogo from "@/assets/exploitby-logo.png";

interface LogoProps {
  className?: string;
  size?: number;
  variant?: "default" | "horizontal" | "icon";
  showText?: boolean;
}

const Logo = ({ className = "", size = 40, variant = "default", showText = false }: LogoProps) => {
  // Icon-only version (smallest)
  if (variant === "icon") {
    return (
      <img
        src={exploitbyLogo}
        alt="Exploit.By"
        width={size}
        height={size}
        className={`object-contain ${className}`}
      />
    );
  }

  // Horizontal version with text
  if (variant === "horizontal") {
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        <img
          src={exploitbyLogo}
          alt="Exploit.By"
          width={size}
          height={size}
          className="object-contain"
        />
        <div className="flex flex-col">
          <span className="font-display font-bold text-foreground text-lg leading-tight tracking-tight">
            Exploit<span className="text-primary">.By</span>
          </span>
          <span className="text-muted-foreground text-xs font-medium tracking-wide uppercase">
            Cybersecurity
          </span>
        </div>
      </div>
    );
  }

  // Default version
  return (
    <img
      src={exploitbyLogo}
      alt="Exploit.By"
      width={size}
      height={size}
      className={`object-contain ${className}`}
    />
  );
};

export default Logo;
