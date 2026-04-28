import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Demo from "./pages/Demo";
import NotFound from "./pages/NotFound";
import GenericPage from "./pages/GenericPage";
import PricingPage from "./pages/PricingPage";
import SolutionPage from "./pages/SolutionPage";
import HowItWorksPage from "./pages/HowItWorksPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import AffiliatePage from "./pages/AffiliatePage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/demo" element={<Demo />} />
          <Route path="/solution" element={<SolutionPage />} />
          <Route path="/pricing-and-plan" element={<PricingPage />} />
          <Route path="/how-it-work" element={<HowItWorksPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/affiliate" element={<AffiliatePage />} />
          <Route path="/apply" element={<GenericPage title="Apply" />} />
          <Route path="/booking" element={<GenericPage title="Booking" />} />
          <Route path="/thankyou" element={<GenericPage title="Thank You" />} />
          <Route path="/term-of-service" element={<GenericPage title="Terms of Service" />} />
          <Route path="/privacy-policy" element={<GenericPage title="Privacy Policy" />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
