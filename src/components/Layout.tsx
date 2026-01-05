import { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import ChatWidget from "./ChatWidget";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden">
      {/* Enhanced cybersecurity background pattern */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Multi-layer gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(var(--primary)/0.08),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,hsl(var(--accent)/0.06),transparent_50%)]" />
        
        {/* Enhanced circuit pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="circuit" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
              <circle cx="60" cy="60" r="2" fill="currentColor" className="text-primary" />
              <circle cx="60" cy="60" r="8" stroke="currentColor" strokeWidth="0.5" fill="none" className="text-primary" opacity="0.5" />
              <path d="M60 0 L60 52 M60 68 L60 120 M0 60 L52 60 M68 60 L120 60" 
                    stroke="currentColor" strokeWidth="0.5" className="text-primary" />
              <circle cx="0" cy="0" r="1.5" fill="currentColor" className="text-primary" />
              <circle cx="120" cy="0" r="1.5" fill="currentColor" className="text-primary" />
              <circle cx="0" cy="120" r="1.5" fill="currentColor" className="text-primary" />
              <circle cx="120" cy="120" r="1.5" fill="currentColor" className="text-primary" />
              <path d="M0 0 L30 30 M120 0 L90 30 M0 120 L30 90 M120 120 L90 90" 
                    stroke="currentColor" strokeWidth="0.3" className="text-primary" opacity="0.3" />
            </pattern>
          </defs>
          <rect x="0" y="0" width="100%" height="100%" fill="url(#circuit)" />
        </svg>

        {/* Animated gradient orbs with improved effects */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/8 rounded-full blur-[100px] animate-float opacity-60" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-accent/8 rounded-full blur-[80px] animate-float-delayed opacity-50" />
        <div className="absolute top-1/2 right-1/3 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[60px] animate-float opacity-40" style={{ animationDelay: '4s' }} />
        
        {/* Subtle grid lines */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: 'linear-gradient(hsl(var(--primary)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)',
          backgroundSize: '100px 100px'
        }} />
      </div>

      <div className="relative z-10">
        <Header />
        <main className="pt-16">
          {children}
        </main>
        <Footer />
      </div>

      {/* Chat Widget */}
      <ChatWidget />
    </div>
  );
};

export default Layout;
