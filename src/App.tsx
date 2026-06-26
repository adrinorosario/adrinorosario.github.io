import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import Projects from "./pages/Projects.tsx";
import ProjectDetail from "./pages/ProjectDetail.tsx";
import WritingResearch from "./pages/WritingResearch.tsx";
import WritingCurrent from "./pages/WritingCurrent.tsx";
import WritingInterests from "./pages/WritingInterests.tsx";
import NotFound from "./pages/NotFound.tsx";
import { DetectionCursor } from "@/components/DetectionCursor";

const queryClient = new QueryClient();

// Only show the detection cursor on non-home routes
const ConditionalCursor = () => {
  const location = useLocation();
  if (location.pathname === "/") return null;
  return <DetectionCursor />;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ConditionalCursor />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/writing/research" element={<WritingResearch />} />
          <Route path="/writing/current" element={<WritingCurrent />} />
          <Route path="/writing/interests" element={<WritingInterests />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
