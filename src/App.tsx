import React, { useEffect, Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoadingScreen from "@/components/LoadingScreen";
import ErrorBoundary from "@/components/ErrorBoundary";
import NotFound from "./pages/NotFound";
import AOS from "aos";
import "aos/dist/aos.css";

const Index = lazy(() => import("./pages/Index"));
const Menu = lazy(() => import("./pages/Menu"));
const Kasir = lazy(() => import("./pages/Kasir"));
const AdminKasir = lazy(() => import("./pages/AdminKasir"));

const queryClient = new QueryClient();

const App = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,   // animation duration
      once: true,      // animate only once
      offset: 100,     // trigger point
    });

    // Hide the initial page loader once React app mounts
    const appLoader = document.getElementById("app-loader");
    if (appLoader) {
      setTimeout(() => {
        appLoader.style.opacity = "0";
        appLoader.style.pointerEvents = "none";
      }, 300);
    }
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ErrorBoundary>
            <Suspense fallback={<LoadingScreen />}>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/menu" element={<Menu />} />
                <Route path="/kasir" element={<Kasir />} />
                <Route path="/admin/kasir" element={<AdminKasir />} />
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </ErrorBoundary>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
