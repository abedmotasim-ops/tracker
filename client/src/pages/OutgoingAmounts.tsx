import React, { useState, useMemo } from 'react';
import { useLocation } from 'wouter';
import { useLanguage } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ChevronLeft, Download, Filter } from 'lucide-react';

const OutgoingAmounts: React.FC = () => {
  const [, navigate] = useLocation();
  const { t } = useLanguage();

  const [filters, setFilters] = useState({
    activityTypes: [] as string[],
    dateFrom: '',
    dateTo: '',
  });

  const [showFilters, setShowFilters] = useState(false);

  // Mock data
  const mockActivities = [
    { id: 1, type: 'food', name: 'توزيع الطعام', date: '2026-02-28', amount: 500, beneficiaries: 100 },
    { id: 2, type: 'water', name: 'توفير المياه', date: '2026-02-27', amount: 300, beneficiaries: 50 },
    { id: 3, type: 'medical', name: 'خدمات طبية', date: '2026-02-26', amount: 800, beneficiaries: 30 },
  ];

  const activityTypeOptions = ['food', 'water', 'medical', 'education', 'food_packages', 'health_packages'];

  const filteredActivities = useMemo(() => {
    return mockActivities.filter(activity => {
      const typeMatch = filters.activityTypes.length === 0 || filters.activityTypes.includes(activity.type);
      const dateFromMatch = !filters.dateFrom || new Date(activity.date) >= new Date(filters.dateFrom);
      const dateToMatch = !filters.dateTo || new Date(activity.date) <= new Date(filters.dateTo);
      return typeMatch && dateFromMatch && dateToMatch;
    });
  }, [filters]);

  const totalAmount = filteredActivities.reduce((sum, a) => sum + a.amount, 0);

  const handleActivityTypeToggle = (type: string) => {
    setFilters(prev => ({
      ...prev,
      activityTypes: prev.activityTypes.includes(type)
        ? prev.activityTypes.filter(t => t !== type)
        : [...prev.activityTypes, type],
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <button onClick={() => navigate('/')} className="flex items-center gap-2 text-indigo-600 mb-6">
          <ChevronLeft className="w-5 h-5" /> {t('back')}
        </button>

        <h1 className="text-3xl font-bold text-gray-900 mb-8">المبالغ الصادرة</h1>

        {/* Summary */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <p className="text-gray-600 mb-2">إجمالي المبالغ الصادرة</p>
          <p className="text-4xl font-bold text-indigo-600">${totalAmount.toLocaleString('en-US')}</p>
        </div>

        {/* Filters */}
        <Button onClick={() => setShowFilters(!showFilters)} className="mb-6">
          <Filter className="w-4 h-4 mr-2" /> الفلاتر
        </Button>

        {showFilters && (
          <div className="bg-white rounded-lg shadow p-6 mb-8">
            <div className="mb-4">
              <label className="block text-sm font-medium mb-3">نوع النشاط</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {activityTypeOptions.map(type => (
                  <label key={type} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={filters.activityTypes.includes(type)}
                      onChange={() => handleActivityTypeToggle(type)}
                      className="w-4 h-4 rounded"
                    />
                    <span className="text-sm">{t(type as any)}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                type="date"
                value={filters.dateFrom}
                onChange={e => setFilters(prev => ({ ...prev, dateFrom: e.target.value }))}
                placeholder="من التاريخ"
              />
              <Input
                type="date"
                value={filters.dateTo}
                onChange={e => setFilters(prev => ({ ...prev, dateTo: e.target.value }))}
                placeholder="إلى التاريخ"
              />
            </div>
          </div>
        )}

        {/* Export Buttons */}
        <div className="flex gap-3 mb-8">
          <Button className="flex items-center gap-2 bg-red-600 hover:bg-red-700">
            <Download className="w-4 h-4" /> PDF
          </Button>
          <Button className="flex items-center gap-2 bg-green-600 hover:bg-green-700">
            <Download className="w-4 h-4" /> Excel
          </Button>
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold">النشاط</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">المبلغ</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">التاريخ</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredActivities.map(activity => (
                <tr key={activity.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm">{activity.name}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-indigo-600">${activity.amount}</td>
                  <td className="px-6 py-4 text-sm">{activity.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default OutgoingAmounts;
