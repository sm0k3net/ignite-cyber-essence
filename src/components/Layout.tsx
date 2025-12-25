import { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import ChatWidget from "./ChatWidget";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-background relative">
      {/* Cybersecurity background pattern */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
        
        {/* Circuit pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="circuit" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <circle cx="50" cy="50" r="1.5" fill="currentColor" className="text-primary" />
              <path d="M50 0 L50 45 M50 55 L50 100 M0 50 L45 50 M55 50 L100 50" 
                    stroke="currentColor" strokeWidth="0.5" className="text-primary" />
              <circle cx="0" cy="0" r="1" fill="currentColor" className="text-primary" />
              <circle cx="100" cy="0" r="1" fill="currentColor" className="text-primary" />
              <circle cx="0" cy="100" r="1" fill="currentColor" className="text-primary" />
              <circle cx="100" cy="100" r="1" fill="currentColor" className="text-primary" />
            </pattern>
          </defs>
          <rect x="0" y="0" width="100%" height="100%" fill="url(#circuit)" />
        </svg>

        {/* Animated gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float-delayed" />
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
