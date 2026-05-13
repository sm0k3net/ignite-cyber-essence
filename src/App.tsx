import { useState, useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoadingScreen from "./components/LoadingScreen";
import SeoManager from "./components/SeoManager";
import Index from "./pages/Index";
import Services from "./pages/Services";
import Pentest from "./pages/Pentest";
import PentestQuestionnaire from "./pages/PentestQuestionnaire";
import WebPentest from "./pages/pentest/WebPentest";
import ApiPentest from "./pages/pentest/ApiPentest";
import MobilePentest from "./pages/pentest/MobilePentest";
import NetworkPentest from "./pages/pentest/NetworkPentest";
import CloudPentest from "./pages/pentest/CloudPentest";
import IoTPentest from "./pages/pentest/IoTPentest";
import RedTeam from "./pages/RedTeam";
import Audit from "./pages/Audit";
import VulnerabilityScan from "./pages/VulnerabilityScan";
import SocialEngineering from "./pages/SocialEngineering";
import About from "./pages/About";
import Partnership from "./pages/Partnership";
import Articles from "./pages/Articles";
import ArticleDetail from "./pages/ArticleDetail";
import Portfolio from "./pages/Portfolio";
import Contacts from "./pages/Contacts";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading time for the animation
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <LoadingScreen isLoading={isLoading} />
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <SeoManager />
          <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/services" element={<Services />} />
          <Route path="/pentest" element={<Pentest />} />
          <Route path="/pentest/questionnaire" element={<PentestQuestionnaire />} />
          <Route path="/pentest/web" element={<WebPentest />} />
          <Route path="/pentest/api" element={<ApiPentest />} />
          <Route path="/pentest/mobile" element={<MobilePentest />} />
          <Route path="/pentest/network" element={<NetworkPentest />} />
          <Route path="/pentest/cloud" element={<CloudPentest />} />
          <Route path="/pentest/iot" element={<IoTPentest />} />
          <Route path="/red-team" element={<RedTeam />} />
          <Route path="/audit" element={<Audit />} />
          <Route path="/vulnerability-scan" element={<VulnerabilityScan />} />
          <Route path="/social-engineering" element={<SocialEngineering />} />
          <Route path="/about" element={<About />} />
          <Route path="/partnership" element={<Partnership />} />
          <Route path="/articles" element={<Articles />} />
          <Route path="/articles/:slug" element={<ArticleDetail />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/contacts" element={<Contacts />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
