import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import SpaceLoader from "./components/SpaceLoader";

// Lazy load pages for better performance and to trigger loading states
const Home = lazy(() => import("./pages/Home"));
const Physics = lazy(() => import("./pages/Physics"));
const Calculator = lazy(() => import("./pages/Calculator"));
const AIAssistant = lazy(() => import("./pages/AIAssistant"));
const Technology = lazy(() => import("./pages/Technology"));
const Safety = lazy(() => import("./pages/Safety"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Navbar />
        <Suspense fallback={<SpaceLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/physics" element={<Physics />} />
            <Route path="/calculator" element={<Calculator />} />
            <Route path="/ai-assistant" element={<AIAssistant />} />
            <Route path="/technology" element={<Technology />} />
            <Route path="/safety" element={<Safety />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        <Footer />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
