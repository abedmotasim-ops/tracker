import React, { useState } from 'react';
import { useLocation, useRoute } from 'wouter';
import { useLanguage } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ChevronLeft, Plus, X } from 'lucide-react';
import { toast } from 'sonner';

const ActivityFormPage: React.FC = () => {
  const [, navigate] = useLocation();
  const [match, params] = useRoute('/add-activity/:type');
  const { t } = useLanguage();
  const activityType = params?.type || 'food';

  const [formData, setFormData] = useState({
    campName: '',
    date: new Date().toISOString().split('T')[0],
    quantity: '',
    beneficiaries: '',
    startTime: '',
    endTime: '',
    teamMembers: [],
    notes: '',
    salaries: '',
    salaryNotes: '',
    medicines: [] as { id: number; name: string; quantity: string }[],
    newMedicine: '',
  });

  const [medicinesList, setMedicinesList] = useState([
    { id: 1, name: 'دواء 1' },
    { id: 2, name: 'دواء 2' },
  ]);

  const teamMembers = ['المعتصم بالله', 'شرين', 'عبد الرحمن', 'نبيل', 'نهاية'];

  const handleAddMedicine = () => {
    if (!formData.newMedicine.trim()) {
      toast.error('أدخل اسم الدواء');
      return;
    }
    const newMed = { id: Date.now(), name: formData.newMedicine };
    setMedicinesList([...medicinesList, newMed]);
    setFormData({ ...formData, newMedicine: '' });
    toast.success('تم إضافة الدواء');
  };

  const handleAddMedicineToForm = (medicine: any) => {
    if (!formData.medicines.find(m => m.id === medicine.id)) {
      setFormData({
        ...formData,
        medicines: [...formData.medicines, { ...medicine, quantity: '' }],
      });
    }
  };

  const handleRemoveMedicine = (id: number) => {
    setFormData({
      ...formData,
      medicines: formData.medicines.filter(m => m.id !== id),
    });
  };

  const handleToggleTeamMember = (member: string) => {
    setFormData(prev => ({
      ...prev,
      teamMembers: prev.teamMembers.includes(member)
        ? prev.teamMembers.filter(m => m !== member)
        : [...prev.teamMembers, member],
    }));
  };

  const handleSubmit = () => {
    if (!formData.date || !formData.quantity) {
      toast.error('يرجى ملء الحقول المطلوبة');
      return;
    }
    toast.success('تم حفظ النشاط بنجاح');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <button onClick={() => navigate('/select-activity-type')} className="flex items-center gap-2 text-indigo-600 mb-6">
          <ChevronLeft className="w-5 h-5" /> رجوع
        </button>

        <h1 className="text-3xl font-bold text-gray-900 mb-8">إضافة نشاط</h1>

        <div className="bg-white rounded-lg shadow p-6 space-y-6">
          {/* Basic Fields */}
          <div>
            <label className="block text-sm font-medium mb-2">التاريخ *</label>
            <Input type="date" value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })} />
          </div>

          {/* Camp Name (Food only) */}
          {activityType === 'food' && (
            <div>
              <label className="block text-sm font-medium mb-2">اسم المخيم *</label>
              <Input type="text" placeholder="مثال: مخيم الرحمة" value={formData.campName} onChange={e => setFormData({ ...formData, campName: e.target.value })} />
            </div>
          )}

          {/* Quantity */}
          <div>
            <label className="block text-sm font-medium mb-2">الكمية/المقادير *</label>
            <Input type="number" placeholder={activityType === 'food' ? '100 صنية رز' : activityType === 'water' ? '1000 لتر' : '50'} value={formData.quantity} onChange={e => setFormData({ ...formData, quantity: e.target.value })} />
          </div>

          {/* Beneficiaries */}
          <div>
            <label className="block text-sm font-medium mb-2">عدد المستفيدين</label>
            <Input type="number" placeholder="0" value={formData.beneficiaries} onChange={e => setFormData({ ...formData, beneficiaries: e.target.value })} />
          </div>

          {/* Time */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">وقت البداية</label>
              <Input type="time" value={formData.startTime} onChange={e => setFormData({ ...formData, startTime: e.target.value })} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">وقت النهاية</label>
              <Input type="time" value={formData.endTime} onChange={e => setFormData({ ...formData, endTime: e.target.value })} />
            </div>
          </div>

          {/* Team Members */}
          <div>
            <label className="block text-sm font-medium mb-2">أعضاء الفريق</label>
            <div className="space-y-2">
              {teamMembers.map(member => (
                <label key={member} className="flex items-center gap-2">
                  <input type="checkbox" checked={formData.teamMembers.includes(member)} onChange={() => handleToggleTeamMember(member)} />
                  {member}
                </label>
              ))}
            </div>
          </div>

          {/* Salaries (School & Medical) */}
          {(activityType === 'school' || activityType === 'medical') && (
            <>
              <div>
                <label className="block text-sm font-medium mb-2">أجور وحوافز</label>
                <Input type="number" placeholder="0.00" value={formData.salaries} onChange={e => setFormData({ ...formData, salaries: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">ملاحظات الأجور</label>
                <Input type="text" placeholder="مثال: حافز للطاقم الطبي" value={formData.salaryNotes} onChange={e => setFormData({ ...formData, salaryNotes: e.target.value })} />
              </div>
            </>
          )}

          {/* Medicines (Medical only) */}
          {activityType === 'medical' && (
            <div>
              <label className="block text-sm font-medium mb-4">الأصناف المصروفة</label>
              
              {/* Add New Medicine */}
              <div className="mb-4 p-4 bg-gray-50 rounded-lg">
                <label className="block text-sm font-medium mb-2">إضافة صنف جديد</label>
                <div className="flex gap-2">
                  <Input type="text" placeholder="اسم الدواء" value={formData.newMedicine} onChange={e => setFormData({ ...formData, newMedicine: e.target.value })} />
                  <Button onClick={handleAddMedicine} className="bg-green-600 hover:bg-green-700"><Plus className="w-4 h-4" /></Button>
                </div>
              </div>

              {/* Medicine List */}
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">اختر من القائمة</label>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {medicinesList.map(med => (
                    <button key={med.id} onClick={() => handleAddMedicineToForm(med)} className="w-full text-left p-2 hover:bg-indigo-50 rounded border border-gray-200">
                      {med.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Selected Medicines */}
              {formData.medicines.length > 0 && (
                <div className="space-y-2">
                  {formData.medicines.map(med => (
                    <div key={med.id} className="flex items-center gap-2 p-2 bg-indigo-50 rounded">
                      <Input type="number" placeholder="الكمية" value={med.quantity} onChange={e => {
                        const updated = formData.medicines.map(m => m.id === med.id ? { ...m, quantity: e.target.value } : m);
                        setFormData({ ...formData, medicines: updated });
                      }} className="flex-1" />
                      <span className="flex-1">{med.name}</span>
                      <button onClick={() => handleRemoveMedicine(med.id)} className="text-red-600 hover:text-red-700"><X className="w-4 h-4" /></button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium mb-2">ملاحظات</label>
            <textarea placeholder="أي ملاحظات إضافية..." value={formData.notes} onChange={e => setFormData({ ...formData, notes: e.target.value })} className="w-full p-2 border rounded-lg" rows={4} />
          </div>

          {/* Submit */}
          <div className="flex gap-3">
            <Button onClick={handleSubmit} className="flex-1 bg-indigo-600 hover:bg-indigo-700">حفظ النشاط</Button>
            <Button onClick={() => navigate('/select-activity-type')} variant="outline" className="flex-1">إلغاء</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityFormPage;
