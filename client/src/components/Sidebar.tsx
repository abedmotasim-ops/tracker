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
  const [isOpen, setIsOpen] = useState(false);
  const [location, navigate] = useLocation();
  const { logout } = useAuth();

  const handleNavigation = (path: string) => {
    navigate(path);
    setIsOpen(false);
  };

  const handleLogout = () => {
    logout();
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-40 md:hidden bg-indigo-600 hover:bg-indigo-700 text-white rounded-full p-3 shadow-lg"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Sidebar */}
      <div
        className={`fixed right-0 top-0 h-screen w-64 bg-white shadow-lg transform transition-transform duration-300 z-30 md:translate-x-0 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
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

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
