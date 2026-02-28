import React, { useState } from 'react';
import { useLocation } from 'wouter';
import { useLanguage } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ChevronLeft, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

const MedicalClinic: React.FC = () => {
  const [, navigate] = useLocation();
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('statistics');

  const [medicines, setMedicines] = useState([
    { id: 1, name: 'دواء 1', quantity: 50, unit: 'صندوق' },
    { id: 2, name: 'دواء 2', quantity: 100, unit: 'حبة' },
  ]);

  const [staff, setStaff] = useState([
    { id: 1, name: 'الدكتور أحمد', role: 'طبيب' },
    { id: 2, name: 'الممرضة فاطمة', role: 'ممرضة' },
  ]);

  const [newMedicine, setNewMedicine] = useState({ name: '', quantity: '', unit: 'صندوق' });
  const [newStaff, setNewStaff] = useState({ name: '', role: '' });

  const handleAddMedicine = () => {
    if (!newMedicine.name || !newMedicine.quantity) {
      toast.error('يرجى ملء جميع الحقول');
      return;
    }
    setMedicines([...medicines, { id: Date.now(), ...newMedicine, quantity: parseInt(newMedicine.quantity) }]);
    setNewMedicine({ name: '', quantity: '', unit: 'صندوق' });
    toast.success('تم إضافة الدواء');
  };

  const handleAddStaff = () => {
    if (!newStaff.name || !newStaff.role) {
      toast.error('يرجى ملء جميع الحقول');
      return;
    }
    setStaff([...staff, { id: Date.now(), ...newStaff }]);
    setNewStaff({ name: '', role: '' });
    toast.success('تم إضافة الموظف');
  };

  const handleDeleteMedicine = (id: number) => {
    setMedicines(medicines.filter(m => m.id !== id));
    toast.success('تم حذف الدواء');
  };

  const handleDeleteStaff = (id: number) => {
    setStaff(staff.filter(s => s.id !== id));
    toast.success('تم حذف الموظف');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <button onClick={() => navigate('/')} className="flex items-center gap-2 text-indigo-600 mb-6">
          <ChevronLeft className="w-5 h-5" /> رجوع
        </button>

        <h1 className="text-3xl font-bold text-gray-900 mb-8">النقطة الطبية</h1>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b">
          {['statistics', 'medicines', 'staff', 'activities'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 px-4 font-medium ${activeTab === tab ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-gray-600'}`}
            >
              {tab === 'statistics' && 'الإحصائيات'}
              {tab === 'medicines' && 'الأدوية'}
              {tab === 'staff' && 'الكادر العامل'}
              {tab === 'activities' && 'سجل النشاطات'}
            </button>
          ))}
        </div>

        {/* Statistics Tab */}
        {activeTab === 'statistics' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow p-6">
              <p className="text-gray-600 mb-2">إجمالي الأدوية</p>
              <p className="text-4xl font-bold text-indigo-600">{medicines.length}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <p className="text-gray-600 mb-2">الكادر العامل</p>
              <p className="text-4xl font-bold text-green-600">{staff.length}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <p className="text-gray-600 mb-2">النشاطات</p>
              <p className="text-4xl font-bold text-blue-600">12</p>
            </div>
          </div>
        )}

        {/* Medicines Tab */}
        {activeTab === 'medicines' && (
          <div>
            <div className="bg-white rounded-lg shadow p-6 mb-8">
              <h2 className="text-xl font-bold mb-4">إضافة دواء جديد</h2>
              <div className="space-y-4">
                <Input type="text" placeholder="اسم الدواء" value={newMedicine.name} onChange={e => setNewMedicine({ ...newMedicine, name: e.target.value })} />
                <div className="grid grid-cols-2 gap-4">
                  <Input type="number" placeholder="الكمية" value={newMedicine.quantity} onChange={e => setNewMedicine({ ...newMedicine, quantity: e.target.value })} />
                  <Input type="text" placeholder="الوحدة" value={newMedicine.unit} onChange={e => setNewMedicine({ ...newMedicine, unit: e.target.value })} />
                </div>
                <Button onClick={handleAddMedicine} className="w-full bg-green-600 hover:bg-green-700">إضافة</Button>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold">اسم الدواء</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">الكمية</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">الوحدة</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">الإجراء</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {medicines.map(med => (
                    <tr key={med.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm">{med.name}</td>
                      <td className="px-6 py-4 text-sm">{med.quantity}</td>
                      <td className="px-6 py-4 text-sm">{med.unit}</td>
                      <td className="px-6 py-4 text-sm">
                        <button onClick={() => handleDeleteMedicine(med.id)} className="text-red-600 hover:text-red-700">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Staff Tab */}
        {activeTab === 'staff' && (
          <div>
            <div className="bg-white rounded-lg shadow p-6 mb-8">
              <h2 className="text-xl font-bold mb-4">إضافة موظف جديد</h2>
              <div className="space-y-4">
                <Input type="text" placeholder="اسم الموظف" value={newStaff.name} onChange={e => setNewStaff({ ...newStaff, name: e.target.value })} />
                <Input type="text" placeholder="الوظيفة" value={newStaff.role} onChange={e => setNewStaff({ ...newStaff, role: e.target.value })} />
                <Button onClick={handleAddStaff} className="w-full bg-green-600 hover:bg-green-700">إضافة</Button>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold">الاسم</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">الوظيفة</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">الإجراء</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {staff.map(s => (
                    <tr key={s.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm">{s.name}</td>
                      <td className="px-6 py-4 text-sm">{s.role}</td>
                      <td className="px-6 py-4 text-sm">
                        <button onClick={() => handleDeleteStaff(s.id)} className="text-red-600 hover:text-red-700">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Activities Tab */}
        {activeTab === 'activities' && (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold">التاريخ</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">النشاط</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">المستفيدين</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm">2026-02-28</td>
                  <td className="px-6 py-4 text-sm">فحص طبي شامل</td>
                  <td className="px-6 py-4 text-sm">50</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default MedicalClinic;
