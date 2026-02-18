import { useState } from 'react';
import { useLocation } from 'wouter';
import { useAuth } from '@/_core/hooks/useAuth';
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
  label: string;
  icon: React.ReactNode;
  path: string;
}

const navItems: NavItem[] = [
  { label: 'الرئيسية', icon: <Home className="w-5 h-5" />, path: '/' },
  { label: 'إضافة نشاط', icon: <Plus className="w-5 h-5" />, path: '/add-activity' },
  { label: 'النشاطات', icon: <List className="w-5 h-5" />, path: '/activities' },
  { label: 'الإحصائيات', icon: <BarChart3 className="w-5 h-5" />, path: '/statistics' },
  { label: 'التقارير', icon: <FileText className="w-5 h-5" />, path: '/reports' },
  { label: 'إدارة الأعضاء', icon: <Users className="w-5 h-5" />, path: '/members' },
];

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(true); // Desktop: always open
  const [isMobileOpen, setIsMobileOpen] = useState(false); // Mobile: toggle
  const [location, navigate] = useLocation();
  const { logout } = useAuth();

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
        title={isOpen ? 'طي الشريط الجانبي' : 'فرد الشريط الجانبي'}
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
        <div className="bg-gradient-to-b from-indigo-600 to-indigo-700 text-white p-6">
          {isOpen && (
            <>
              <h2 className="text-xl font-bold text-right">متتبع النشاطات</h2>
              <p className="text-indigo-100 text-sm text-right mt-1">إدارة المبادرات</p>
            </>
          )}
        </div>

        {/* Navigation Items */}
        <nav className="p-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => handleNavigation(item.path)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors text-right ${
                location === item.path
                  ? 'bg-indigo-100 text-indigo-600 font-semibold'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
              title={!isOpen ? item.label : ''}
            >
              <ChevronRight className="w-4 h-4" />
              {isOpen && (
                <div className="flex items-center gap-3 flex-1">
                  {item.icon}
                  <span>{item.label}</span>
                </div>
              )}
              {!isOpen && <div className="flex-1 flex justify-center">{item.icon}</div>}
            </button>
          ))}
        </nav>

        {/* Divider */}
        {isOpen && <div className="border-t border-gray-200 mx-4" />}

        {/* Logout Button */}
        {isOpen && (
          <div className="p-4">
            <Button
              onClick={handleLogout}
              variant="outline"
              className="w-full justify-center gap-2 text-red-600 hover:text-red-700 hover:bg-red-50"
            >
              <LogOut className="w-4 h-4" />
              تسجيل الخروج
            </Button>
          </div>
        )}
      </div>

      {/* Mobile Sidebar */}
      <div
        className={`fixed md:hidden right-0 top-0 h-screen w-64 bg-white shadow-lg transform transition-transform duration-300 z-30 ${
          isMobileOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="bg-gradient-to-b from-indigo-600 to-indigo-700 text-white p-6">
          <h2 className="text-xl font-bold text-right">متتبع النشاطات</h2>
          <p className="text-indigo-100 text-sm text-right mt-1">إدارة المبادرات</p>
        </div>

        {/* Navigation Items */}
        <nav className="p-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => handleNavigation(item.path)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors text-right ${
                location === item.path
                  ? 'bg-indigo-100 text-indigo-600 font-semibold'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <ChevronRight className="w-4 h-4" />
              <div className="flex items-center gap-3 flex-1">
                {item.icon}
                <span>{item.label}</span>
              </div>
            </button>
          ))}
        </nav>

        {/* Divider */}
        <div className="border-t border-gray-200 mx-4" />

        {/* Logout Button */}
        <div className="p-4">
          <Button
            onClick={handleLogout}
            variant="outline"
            className="w-full justify-center gap-2 text-red-600 hover:text-red-700 hover:bg-red-50"
          >
            <LogOut className="w-4 h-4" />
            تسجيل الخروج
          </Button>
        </div>
      </div>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
    </>
  );
}
