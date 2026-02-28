import React from 'react';
import { useLocation } from 'wouter';
import { useLanguage } from '@/hooks/useLanguage';
import { ChevronLeft, UtensilsCrossed, Droplet, BookOpen, Heart, Package, Pill, MoreHorizontal } from 'lucide-react';

const SelectActivityType: React.FC = () => {
  const [, navigate] = useLocation();
  const { t } = useLanguage();

  const activityTypes = [
    { id: 'food', label: 'food', icon: UtensilsCrossed, color: 'bg-orange-500', description: 'foodDescription' },
    { id: 'water', label: 'water', icon: Droplet, color: 'bg-blue-500', description: 'waterDescription' },
    { id: 'education', label: 'education', icon: BookOpen, color: 'bg-green-500', description: 'educationDescription' },
    { id: 'medical', label: 'medical', icon: Heart, color: 'bg-red-500', description: 'medicalDescription' },
    { id: 'food_packages', label: 'food_packages', icon: Package, color: 'bg-yellow-500', description: 'foodPackagesDescription' },
    { id: 'health_packages', label: 'health_packages', icon: Pill, color: 'bg-purple-500', description: 'healthPackagesDescription' },
    { id: 'other', label: 'other', icon: MoreHorizontal, color: 'bg-gray-500', description: 'otherDescription' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-12">
          <button onClick={() => navigate('/')} className="flex items-center gap-2 text-indigo-600 mb-6 hover:text-indigo-700">
            <ChevronLeft className="w-5 h-5" /> {t('back')}
          </button>
          <h1 className="text-4xl font-bold text-gray-900 mb-3">{t('selectActivityType')}</h1>
          <p className="text-lg text-gray-600">{t('selectActivityTypeDescription')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {activityTypes.map((type) => {
            const IconComponent = type.icon;
            return (
              <button
                key={type.id}
                onClick={() => navigate(`/add-activity/${type.id}`)}
                className="group relative overflow-hidden rounded-xl bg-white shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <div className={`absolute inset-0 ${type.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />

                <div className="relative p-8 flex flex-col items-center justify-center min-h-64">
                  <div className={`${type.color} rounded-full p-4 mb-4 text-white shadow-lg group-hover:shadow-xl transition-all duration-300`}>
                    <IconComponent className="w-8 h-8" />
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-2 text-center group-hover:text-indigo-600 transition-colors">
                    {t(type.label as any)}
                  </h3>

                  <p className="text-sm text-gray-600 text-center mb-4 group-hover:text-gray-700 transition-colors">
                    {t(type.description as any)}
                  </p>

                  <div className="mt-auto pt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ChevronLeft className="w-5 h-5 text-indigo-600 rotate-180" />
                  </div>
                </div>

                <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-indigo-600 transition-colors duration-300" />
              </button>
            );
          })}
        </div>

        <div className="mt-12 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <p className="text-center text-blue-900 text-sm">
            {t('selectActivityTypeDescription')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default SelectActivityType;
