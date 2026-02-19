import { useState } from 'react';
import { useLocation } from 'wouter';
import { useAuth } from '@/_core/hooks/useAuth';
import { useLanguage } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/button';
import {
  Home,
  Plus,
  List,
  BarChart3,
  FileText,
  Users,
  LogOut,
  Menu,
  X,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';

interface NavItem {
  labelKey: string;
  icon: React.ReactNode;
  path: string;
}

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [location, navigate] = useLocation();
  const { logout } = useAuth();
  const { t } = useLanguage();

  const navItems: NavItem[] = [
    { labelKey: 'home', icon: <Home className="w-5 h-5" />, path: '/' },
    { labelKey: 'addActivity', icon: <Plus className="w-5 h-5" />, path: '/add-activity' },
    { labelKey: 'activities', icon: <List className="w-5 h-5" />, path: '/activities' },
    { labelKey: 'statistics', icon: <BarChart3 className="w-5 h-5" />, path: '/statistics' },
    { labelKey: 'reports', icon: <FileText className="w-5 h-5" />, path: '/reports' },
    { labelKey: 'members', icon: <Users className="w-5 h-5" />, path: '/members' },
  ];

  const handleNavigation = (path: string) => {
    navigate(path);
    setIsMobileOpen(false);
  };

  const handleLogout = () => {
    logout();
    setIsMobileOpen(false);
  };

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
    window.dispatchEvent(new Event('sidebar-toggle'));
  };

  return (
    <>
      {/* Desktop Toggle Button */}
      <button
        onClick={toggleSidebar}
        className="hidden md:fixed md:block top-4 right-4 z-40 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg p-2 shadow-lg transition-all pr-12"
        title={isOpen ? 'طي' : 'فرد'}
      >
        {isOpen ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
      </button>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="fixed bottom-6 right-6 z-40 md:hidden bg-indigo-600 hover:bg-indigo-700 text-white rounded-full p-3 shadow-lg"
      >
        {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Desktop Sidebar */}
      <div
        className={`hidden md:fixed md:block right-0 top-0 h-screen bg-white shadow-lg transition-all duration-300 z-20 ${
          isOpen ? 'w-64' : 'w-0'
        } overflow-hidden`}
      >
        {/* Header */}
        <div className="p-6 border-b">
          <h1 className="text-xl font-bold text-indigo-600">Tracker</h1>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => handleNavigation(item.path)}
              className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${
                location === item.path
                  ? 'bg-indigo-100 text-indigo-600 font-semibold'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              {item.icon}
              <span>{t(item.labelKey as any)}</span>
            </button>
          ))}
        </nav>

        {/* Logout Button */}
        <div className="absolute bottom-4 right-4 left-4">
          <Button
            onClick={handleLogout}
            variant="outline"
            className="w-full flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            {t('logout' as any)}
          </Button>
        </div>
      </div>

      {/* Mobile Sidebar */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-30 md:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsMobileOpen(false)} />
          <div className="absolute right-0 top-0 h-screen w-64 bg-white shadow-lg">
            {/* Header */}
            <div className="p-6 border-b">
              <h1 className="text-xl font-bold text-indigo-600">{t('appTitle')}</h1>
            </div>

            {/* Navigation */}
            <nav className="p-4 space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.path}
                  onClick={() => handleNavigation(item.path)}
                  className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${
                    location === item.path
                      ? 'bg-indigo-100 text-indigo-600 font-semibold'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {item.icon}
                  <span>{t(item.labelKey as any)}</span>
                </button>
              ))}
            </nav>

            {/* Logout Button */}
            <div className="absolute bottom-4 right-4 left-4">
              <Button
                onClick={handleLogout}
                variant="outline"
                className="w-full flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                {t('logout' as any)}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
