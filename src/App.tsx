import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import SpaceLoader from "./components/SpaceLoader";
import { AuthProvider } from "./hooks/useAuth";

// Lazy load pages for better performance and to trigger loading states
const Home = lazy(() => import("./pages/Home"));
const Physics = lazy(() => import("./pages/Physics"));
const Calculator = lazy(() => import("./pages/Calculator"));
const AIAssistant = lazy(() => import("./pages/AIAssistant"));
const Technology = lazy(() => import("./pages/Technology"));
const Safety = lazy(() => import("./pages/Safety"));
const Auth = lazy(() => import("./pages/Auth"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Navbar />
          <Suspense fallback={<SpaceLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/physics" element={<Physics />} />
              <Route path="/calculator" element={<Calculator />} />
              <Route path="/ai-assistant" element={<AIAssistant />} />
              <Route path="/technology" element={<Technology />} />
              <Route path="/safety" element={<Safety />} />
              <Route path="/auth" element={<Auth />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
          <Footer />
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
