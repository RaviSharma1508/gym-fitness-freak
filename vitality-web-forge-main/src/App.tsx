
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          {/* We will implement these pages in future iterations */}
          <Route path="/exercises" element={<NotFound />} />
          <Route path="/exercises/strength" element={<NotFound />} />
          <Route path="/exercises/cardio" element={<NotFound />} />
          <Route path="/exercises/flexibility" element={<NotFound />} />
          <Route path="/exercises/fullbody" element={<NotFound />} />
          <Route path="/nutrition" element={<NotFound />} />
          <Route path="/nutrition/weekly" element={<NotFound />} />
          <Route path="/nutrition/bulking" element={<NotFound />} />
          <Route path="/nutrition/cutting" element={<NotFound />} />
          <Route path="/nutrition/macros" element={<NotFound />} />
          <Route path="/planner" element={<NotFound />} />
          <Route path="/pricing" element={<NotFound />} />
          <Route path="/contact" element={<NotFound />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
