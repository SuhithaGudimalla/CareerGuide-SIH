import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Quiz from "./pages/Quiz";
import CareerTree from "./pages/CareerTree";
import RankPredictor from "./pages/RankPredictor";
import ScholarshipFinder from "./pages/ScholarshipFinder";
import CollegeFinder from "./pages/CollegeFinder";
import Timeline from "./pages/Timeline";
import ParentMode from "./pages/ParentMode";
import AIMentor from "./pages/AIMentor";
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
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/career-tree" element={<CareerTree />} />
          <Route path="/rank-predictor" element={<RankPredictor />} />
          <Route path="/scholarships" element={<ScholarshipFinder />} />
          <Route path="/colleges" element={<CollegeFinder />} />
          <Route path="/timeline" element={<Timeline />} />
          <Route path="/parent-mode" element={<ParentMode />} />
          <Route path="/ai-mentor" element={<AIMentor />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;