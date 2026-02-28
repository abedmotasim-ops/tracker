import React, { useState, useMemo } from 'react';
import { useLocation } from 'wouter';
import { useLanguage } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ChevronLeft, Download, Filter, Plus, X } from 'lucide-react';
import { toast } from 'sonner';

const IncomingAmounts: React.FC = () => {
  const [, navigate] = useLocation();
  const { t } = useLanguage();
  const [filters, setFilters] = useState({ dateFrom: '', dateTo: '' });
  const [showFilters, setShowFilters] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [incomings, setIncomings] = useState([
    { id: 1, source: 'تبرعات', date: '2026-02-28', amount: 2000 },
    { id: 2, source: 'منح حكومية', date: '2026-02-27', amount: 1500 },
    { id: 3, source: 'تبرعات', date: '2026-02-26', amount: 1500 },
  ]);
  const [formData, setFormData] = useState({
    source: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
  });

  const handleAddIncoming = () => {
    if (!formData.source || !formData.amount || !formData.date) {
      toast.error('يرجى ملء جميع الحقول');
      return;
    }
    const newIncoming = {
      id: Math.max(...incomings.map(i => i.id), 0) + 1,
      source: formData.source,
      amount: parseFloat(formData.amount),
      date: formData.date,
    };
    setIncomings([newIncoming, ...incomings]);
    setFormData({ source: '', amount: '', date: new Date().toISOString().split('T')[0] });
    setShowAddModal(false);
    toast.success('تم إضافة المبلغ الوارد بنجاح');
  };

  const filteredIncomings = useMemo(() => {
    return incomings.filter(incoming => {
      const dateFromMatch = !filters.dateFrom || new Date(incoming.date) >= new Date(filters.dateFrom);
      const dateToMatch = !filters.dateTo || new Date(incoming.date) <= new Date(filters.dateTo);
      return dateFromMatch && dateToMatch;
    });
  }, [filters, incomings]);

  const totalAmount = filteredIncomings.reduce((sum, a) => sum + a.amount, 0);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <button onClick={() => navigate('/')} className="flex items-center gap-2 text-indigo-600 mb-6">
          <ChevronLeft className="w-5 h-5" /> {t('back')}
        </button>
        <h1 className="text-3xl font-bold text-gray-900 mb-8">المبالغ الواردة</h1>
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <p className="text-gray-600 mb-2">إجمالي المبالغ الواردة</p>
          <p className="text-4xl font-bold text-green-600">${totalAmount.toLocaleString('en-US')}</p>
        </div>
        <div className="flex gap-3 mb-6">
          <Button onClick={() => setShowAddModal(true)} className="flex items-center gap-2 bg-green-600 hover:bg-green-700">
            <Plus className="w-4 h-4" /> إضافة مبلغ وارد
          </Button>
          <Button onClick={() => setShowFilters(!showFilters)} variant="outline" className="flex items-center gap-2">
            <Filter className="w-4 h-4" /> الفلاتر
          </Button>
        </div>
        {showFilters && (
          <div className="bg-white rounded-lg shadow p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input type="date" value={filters.dateFrom} onChange={e => setFilters(prev => ({ ...prev, dateFrom: e.target.value }))} placeholder="من التاريخ" />
              <Input type="date" value={filters.dateTo} onChange={e => setFilters(prev => ({ ...prev, dateTo: e.target.value }))} placeholder="إلى التاريخ" />
            </div>
          </div>
        )}
        <div className="flex gap-3 mb-8">
          <Button className="flex items-center gap-2 bg-red-600 hover:bg-red-700"><Download className="w-4 h-4" /> PDF</Button>
          <Button className="flex items-center gap-2 bg-green-600 hover:bg-green-700"><Download className="w-4 h-4" /> Excel</Button>
        </div>
        {showAddModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md mx-4">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">إضافة مبلغ وارد</h2>
                <button onClick={() => setShowAddModal(false)} className="text-gray-500 hover:text-gray-700"><X className="w-5 h-5" /></button>
              </div>
              <div className="space-y-4">
                <div><label className="block text-sm font-medium mb-2">مصدر المبلغ</label><Input type="text" placeholder="مثال: تبرعات، منح حكومية" value={formData.source} onChange={e => setFormData({ ...formData, source: e.target.value })} /></div>
                <div><label className="block text-sm font-medium mb-2">المبلغ</label><Input type="number" placeholder="0.00" value={formData.amount} onChange={e => setFormData({ ...formData, amount: e.target.value })} /></div>
                <div><label className="block text-sm font-medium mb-2">التاريخ</label><Input type="date" value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })} /></div>
              </div>
              <div className="flex gap-3 mt-6">
                <Button onClick={handleAddIncoming} className="flex-1 bg-green-600 hover:bg-green-700">حفظ</Button>
                <Button onClick={() => setShowAddModal(false)} variant="outline" className="flex-1">إلغاء</Button>
              </div>
            </div>
          </div>
        )}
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
                  <td className="px-6 py-4 text-sm font-semibold text-green-600">${incoming.amount.toLocaleString('en-US')}</td>
                  <td className="px-6 py-4 text-sm">{incoming.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredIncomings.length === 0 && (<div className="text-center py-12"><p className="text-gray-600">لا توجد مبالغ واردة</p></div>)}
        </div>
      </div>
    </div>
  );
};

export default IncomingAmounts;
