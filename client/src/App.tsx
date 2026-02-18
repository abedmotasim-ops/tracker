import { useState, useEffect } from 'react';
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { Sidebar } from "./components/Sidebar";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import AddActivity from "./pages/AddActivity";
import EditActivity from "./pages/EditActivity";
import Activities from "./pages/Activities";
import Statistics from "./pages/Statistics";
import Reports from "./pages/Reports";
import Members from "./pages/Members";

function Router({ sidebarOpen }: { sidebarOpen: boolean }) {
  // make sure to consider if you need authentication for certain routes
  return (
    <div className={`w-full transition-all duration-300 ${sidebarOpen ? 'md:pr-64' : 'md:pr-0'}`}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/add-activity" component={AddActivity} />
        <Route path="/edit-activity/:id" component={EditActivity} />
        <Route path="/activities" component={Activities} />
        <Route path="/statistics" component={Statistics} />
        <Route path="/reports" component={Reports} />
        <Route path="/members" component={Members} />
        <Route path="/404" component={NotFound} />
        {/* Final fallback route */}
        <Route component={NotFound} />
      </Switch>
    </div>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    const handleSidebarToggle = () => {
      setSidebarOpen(prev => !prev);
    };

    window.addEventListener('sidebar-toggle', handleSidebarToggle);
    return () => window.removeEventListener('sidebar-toggle', handleSidebarToggle);
  }, []);

  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Sidebar onToggle={() => setSidebarOpen(prev => !prev)} />
          <Router sidebarOpen={sidebarOpen} />
          <ScrollToTop />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
