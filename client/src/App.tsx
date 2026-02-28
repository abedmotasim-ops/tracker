import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { Sidebar } from "./components/Sidebar";
import ScrollToTop from "./components/ScrollToTop";
import { useLanguage } from "./hooks/useLanguage";
import { useEffect, useState } from "react";
import Home from "./pages/Home";
import AddActivity from "./pages/AddActivity";
import EditActivity from "./pages/EditActivity";
import Activities from "./pages/Activities";
import Statistics from "./pages/Statistics";
import Reports from "./pages/Reports";
import Members from "./pages/Members";
import AddMember from '@/pages/AddMember';
import SelectActivityType from '@/pages/SelectActivityType';
import ActivityFormPage from '@/pages/ActivityFormPage';
import OutgoingAmounts from '@/pages/OutgoingAmounts';
import IncomingAmounts from '@/pages/IncomingAmounts';
import MedicalClinic from '@/pages/MedicalClinic';

function Router({ sidebarOpen }: { sidebarOpen: boolean }) {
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
        <Route path="/add-member" component={AddMember} />
        <Route path="/select-activity-type" component={SelectActivityType} />
        <Route path="/add-activity/:type" component={ActivityFormPage} />
        <Route path="/outgoing-amounts" component={OutgoingAmounts} />
        <Route path="/incoming-amounts" component={IncomingAmounts} />
        <Route path="/medical-clinic" component={MedicalClinic} />
        <Route path="/404" component={NotFound} />
        <Route component={NotFound} />
      </Switch>
    </div>
  );
}

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { language } = useLanguage();

  useEffect(() => {
    const handleSidebarToggle = () => {
      setSidebarOpen(prev => !prev);
    };
    window.addEventListener('sidebar-toggle', handleSidebarToggle);
    return () => window.removeEventListener('sidebar-toggle', handleSidebarToggle);
  }, []);

  // تطبيق اتجاه النص حسب اللغة
  useEffect(() => {
    const htmlElement = document.documentElement;
    if (language === 'ar') {
      htmlElement.setAttribute('dir', 'rtl');
      htmlElement.setAttribute('lang', 'ar');
      document.body.style.direction = 'rtl';
    } else {
      htmlElement.setAttribute('dir', 'ltr');
      htmlElement.setAttribute('lang', language);
      document.body.style.direction = 'ltr';
    }
  }, [language]);

  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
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
