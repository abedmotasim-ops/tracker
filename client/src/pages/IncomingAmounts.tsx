import React, { useState, useMemo } from 'react';
import { useLocation } from 'wouter';
import { useLanguage } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ChevronLeft, Download, Filter } from 'lucide-react';

const IncomingAmounts: React.FC = () => {
  const [, navigate] = useLocation();
  const { t } = useLanguage();

  const [filters, setFilters] = useState({
    dateFrom: '',
    dateTo: '',
  });

  const [showFilters, setShowFilters] = useState(false);

  // Mock data
  const mockIncomings = [
    { id: 1, source: 'تبرعات', date: '2026-02-28', amount: 2000 },
    { id: 2, source: 'منح حكومية', date: '2026-02-27', amount: 1500 },
    { id: 3, source: 'تبرعات', date: '2026-02-26', amount: 1500 },
  ];

  const filteredIncomings = useMemo(() => {
    return mockIncomings.filter(incoming => {
      const dateFromMatch = !filters.dateFrom || new Date(incoming.date) >= new Date(filters.dateFrom);
      const dateToMatch = !filters.dateTo || new Date(incoming.date) <= new Date(filters.dateTo);
      return dateFromMatch && dateToMatch;
    });
  }, [filters]);

  const totalAmount = filteredIncomings.reduce((sum, a) => sum + a.amount, 0);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <button onClick={() => navigate('/')} className="flex items-center gap-2 text-indigo-600 mb-6">
          <ChevronLeft className="w-5 h-5" /> {t('back')}
        </button>

        <h1 className="text-3xl font-bold text-gray-900 mb-8">المبالغ الواردة</h1>

        {/* Summary */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <p className="text-gray-600 mb-2">إجمالي المبالغ الواردة</p>
          <p className="text-4xl font-bold text-green-600">${totalAmount.toLocaleString('en-US')}</p>
        </div>

        {/* Filters */}
        <Button onClick={() => setShowFilters(!showFilters)} className="mb-6">
          <Filter className="w-4 h-4 mr-2" /> الفلاتر
        </Button>

        {showFilters && (
          <div className="bg-white rounded-lg shadow p-6 mb-8">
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
                <th className="px-6 py-3 text-left text-sm font-semibold">المصدر</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">المبلغ</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">التاريخ</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredIncomings.map(incoming => (
                <tr key={incoming.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm">{incoming.source}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-green-600">${incoming.amount}</td>
                  <td className="px-6 py-4 text-sm">{incoming.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default IncomingAmounts;
