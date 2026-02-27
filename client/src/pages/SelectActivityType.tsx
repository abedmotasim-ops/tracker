import React from 'react';
import { useLocation } from 'wouter';
import { useLanguage } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/button';
import { ChevronLeft, Utensils, Droplets, BookOpen, Heart, Package, Package2, MoreHorizontal } from 'lucide-react';

const SelectActivityType: React.FC = () => {
  const [, navigate] = useLocation();
  const { t } = useLanguage();

  const activityTypes = [
    { id: 'food', label: t('food'), icon: Utensils, color: 'bg-orange-100 text-orange-600' },
    { id: 'water', label: t('water'), icon: Droplets, color: 'bg-blue-100 text-blue-600' },
    { id: 'education', label: t('education'), icon: BookOpen, color: 'bg-green-100 text-green-600' },
    { id: 'medical', label: t('medical'), icon: Heart, color: 'bg-red-100 text-red-600' },
    { id: 'food_packages', label: t('food_packages'), icon: Package, color: 'bg-yellow-100 text-yellow-600' },
    { id: 'health_packages', label: t('health_packages'), icon: Package2, color: 'bg-purple-100 text-purple-600' },
    { id: 'other', label: t('other'), icon: MoreHorizontal, color: 'bg-gray-100 text-gray-600' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <button onClick={() => navigate('/')} className="flex items-center gap-2 text-indigo-600 mb-4">
          <ChevronLeft className="w-5 h-5" /> {t('back')}
        </button>
        <h1 className="text-4xl font-bold text-gray-900 mb-8">{t('selectActivityType')}</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {activityTypes.map((type) => {
            const IconComponent = type.icon;
            return (
              <button
                key={type.id}
                onClick={() => navigate(`/add-activity/${type.id}`)}
                className={`p-6 rounded-2xl border-2 transition-all hover:scale-105 hover:shadow-lg ${type.color}`}
              >
                <IconComponent className="w-16 h-16 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-center">{type.label}</h3>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SelectActivityType;
