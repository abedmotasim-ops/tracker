import { useState } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';
import { useLanguage } from '@/hooks/useLanguage';
import { formatNumberEnglish } from '@/lib/dateFormatter';

const activityTypes = [
  { value: 'food', label: 'طعام', icon: '🍲' },
  { value: 'water', label: 'مياه', icon: '💧' },
  { value: 'medical', label: 'نقطة طبية', icon: '⚕️' },
  { value: 'education', label: 'مدرسة', icon: '📚' },
  { value: 'food_packages', label: 'طرود غذائية', icon: '📦' },
  { value: 'health_packages', label: 'طرود صحية', icon: '🏥' },
  { value: 'other', label: 'أخرى', icon: '📌' },
];

const teamMembersOptions = [
  'معتصم',
  'نبيل',
  'عبد الرحمن',
  'شرين',
  'نهاية',
  'حنين',
];

export default function AddActivity() {
  const [, navigate] = useLocation();
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({
    type: 'food',
    date: new Date().toISOString().split('T')[0],
    location: '',
    locationCoordinates: '',
    beneficiaries: '',
    amount: '',
    currency: 'USD',
    description: '',
    quantity: '',
    startTime: '',
    endTime: '',
    teamMembers: [] as string[],
    invoiceFile: null as File | null,
    customActivityType: '',
  });

  const createActivityMutation = trpc.activities.create.useMutation({
    onSuccess: () => {
      toast.success('تم إضافة النشاط بنجاح');
      navigate('/activities');
    },
    onError: (error) => {
      toast.error(error.message || 'حدث خطأ أثناء إضافة النشاط');
    },
  });

  const handleTeamMemberChange = (member: string, checked: boolean) => {
    setFormData({
      ...formData,
      teamMembers: checked
        ? [...formData.teamMembers, member]
        : formData.teamMembers.filter((m) => m !== member),
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.location.trim()) {
      toast.error('الموقع مطلوب');
      return;
    }

    if (!formData.beneficiaries || parseInt(formData.beneficiaries) < 0) {
      toast.error('عدد المستفيدين غير صحيح');
      return;
    }

    if (!formData.amount || parseInt(formData.amount) < 0) {
      toast.error('القيمة المالية غير صحيحة');
      return;
    }

    if (formData.type === 'other' && !formData.customActivityType.trim()) {
      toast.error('يرجى تحديد نوع النشاط الآخر');
      return;
    }

    const finalDescription = formData.type === 'other' && formData.customActivityType
      ? `${formData.description ? formData.description + ' - ' : ''}نوع النشاط: ${formData.customActivityType}`
      : formData.description;

    createActivityMutation.mutate({
      type: formData.type as any,
      date: new Date(formData.date),
      location: formData.location,
      locationCoordinates: formData.locationCoordinates || undefined,
      beneficiaries: parseInt(formData.beneficiaries),
      amount: parseInt(formData.amount) * 100,
      currency: formData.currency,
      description: finalDescription || undefined,
      quantity: formData.quantity || undefined,
      startTime: formData.startTime || undefined,
      endTime: formData.endTime || undefined,
      teamMembers: formData.teamMembers.length > 0 ? formData.teamMembers : undefined,
    });
  };

  const selectedType = activityTypes.find((t) => t.value === formData.type);
  const isOtherSelected = formData.type === 'other';

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <div className="flex justify-between items-start mb-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate('/')}
              className="text-indigo-600 hover:text-indigo-700"
            >
              ← العودة للرئيسية
            </Button>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 text-right">إضافة نشاط جديد</h1>
          <p className="text-gray-600 mt-2 text-right">سجل نشاطاً جديداً في المؤسسة</p>
        </div>

        <Card className="shadow-lg">
          <CardHeader className="text-right">
            <CardTitle>تفاصيل النشاط</CardTitle>
            <CardDescription>أدخل معلومات النشاط الجديد</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Type Selection */}
              <div>
                <Label className="text-right block mb-3">نوع النشاط</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {activityTypes.map((type) => (
                    <button
                      key={type.value}
                      type="button"
                      onClick={() => setFormData({ ...formData, type: type.value })}
                      className={`p-4 rounded-lg border-2 transition text-center ${
                        formData.type === type.value
                          ? 'border-indigo-600 bg-indigo-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="text-3xl mb-2">{type.icon}</div>
                      <div className="text-sm font-medium">{type.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Activity Type Input */}
              {formData.type === 'other' && (
                <div>
                  <Label htmlFor="customActivityType" className="text-right block mb-2">
                    اكتب نوع النشاط الآخر
                  </Label>
                  <Input
                    id="customActivityType"
                    placeholder="مثال: برنامج تدريبي، حملة توعية، إلخ"
                    value={formData.customActivityType}
                    onChange={(e) => setFormData({ ...formData, customActivityType: e.target.value })}
                    className="text-right"
                  />
                </div>
              )}

              {/* Date and Location */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="date" className="text-right block mb-2">
                    التاريخ
                  </Label>
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="ltr-input"
                    lang="en"
                    dir="ltr"
                  />
                </div>
                <div>
                  <Label htmlFor="location" className="text-right block mb-2">
                    الموقع
                  </Label>
                  <Input
                    id="location"
                    placeholder="أدخل موقع النشاط"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="text-right"
                  />
                </div>
              </div>

              {/* Location Coordinates (Google Maps) */}
              <div>
                <Label htmlFor="coordinates" className="text-right block mb-2">
                  إحداثيات الموقع (خطوط الطول والعرض)
                </Label>
                <Input
                  id="coordinates"
                  placeholder="مثال: 24.7136,46.6753"
                  value={formData.locationCoordinates}
                  onChange={(e) => setFormData({ ...formData, locationCoordinates: e.target.value })}
                  className="text-right"
                />
                <p className="text-xs text-gray-500 mt-1 text-right">يمكنك الحصول على الإحداثيات من Google Maps</p>
              </div>

              {/* Beneficiaries and Amount */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="beneficiaries" className="text-right block mb-2">
                    عدد المستفيدين
                  </Label>
                  <Input
                    id="beneficiaries"
                    type="number"
                    min="0"
                    placeholder="0"
                    value={formData.beneficiaries}
                    onChange={(e) => setFormData({ ...formData, beneficiaries: e.target.value })}
                    className="ltr-input"
                    lang="en"
                    dir="ltr"
                  />
                </div>
                <div>
                  <Label htmlFor="amount" className="text-right block mb-2">
                    القيمة المالية
                  </Label>
                  <div className="flex gap-2">
                    <Select value={formData.currency} onValueChange={(value) => setFormData({ ...formData, currency: value })}>
                      <SelectTrigger className="w-24">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="USD">USD</SelectItem>
                        <SelectItem value="EUR">EUR</SelectItem>
                        <SelectItem value="SAR">SAR</SelectItem>
                        <SelectItem value="AED">AED</SelectItem>
                      </SelectContent>
                    </Select>
                    <Input
                      id="amount"
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="0.00"
                      value={formData.amount}
                      onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                      className="flex-1 ltr-input"
                      lang="en"
                      dir="ltr"
                    />
                  </div>
                </div>
              </div>

              {/* Quantity/Items */}
              <div>
                <Label htmlFor="quantity" className="text-right block mb-2">
                  الكمية / المقادير / الأصناف
                </Label>
                <Input
                  id="quantity"
                  placeholder="مثال: 50 وجبة، 100 لتر ماء، 30 دواء"
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                  className="text-right"
                />
              </div>

              {/* Time Duration */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="startTime" className="text-right block mb-2">
                    وقت البداية
                  </Label>
                  <Input
                    id="startTime"
                    type="time"
                    value={formData.startTime}
                    onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                    className="ltr-input"
                    lang="en"
                    dir="ltr"
                  />
                </div>
                <div>
                  <Label htmlFor="endTime" className="text-right block mb-2">
                    وقت النهاية
                  </Label>
                  <Input
                    id="endTime"
                    type="time"
                    value={formData.endTime}
                    onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                    className="ltr-input"
                    lang="en"
                    dir="ltr"
                  />
                </div>
              </div>

              {/* Team Members */}
              <div>
                <Label className="text-right block mb-3">أعضاء الفريق المشارك</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 bg-gray-50 p-4 rounded-lg">
                  {teamMembersOptions.map((member) => (
                    <div key={member} className="flex items-center gap-2">
                      <Checkbox
                        id={member}
                        checked={formData.teamMembers.includes(member)}
                        onCheckedChange={(checked) => handleTeamMemberChange(member, checked as boolean)}
                      />
                      <label htmlFor={member} className="text-sm cursor-pointer">
                        {member}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Invoice/Payment Upload */}
              <div>
                <Label htmlFor="invoice" className="text-right block mb-2">
                  تحميل الإشعارات (الفواتير والحويلات)
                </Label>
                <Input
                  id="invoice"
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                  onChange={(e) => setFormData({ ...formData, invoiceFile: e.target.files?.[0] || null })}
                  className="text-right"
                />
                {formData.invoiceFile && (
                  <p className="text-sm text-green-600 mt-2">✓ تم اختيار الملف: {formData.invoiceFile.name}</p>
                )}
              </div>

              {/* Description */}
              <div>
                <Label htmlFor="description" className="text-right block mb-2">
                  {isOtherSelected ? 'ملاحظات إضافية (اختياري)' : 'ملاحظات (اختياري)'}
                </Label>
                <Textarea
                  id="description"
                  placeholder={isOtherSelected ? 'أضف أي ملاحظات إضافية عن النشاط' : 'أضف أي ملاحظات إضافية عن النشاط'}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="text-right min-h-24"
                />
              </div>

              {/* Submit Buttons */}
              <div className="flex gap-4 justify-end">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate('/activities')}
                  disabled={createActivityMutation.isPending}
                >
                  إلغاء
                </Button>
                <Button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-700"
                  disabled={createActivityMutation.isPending}
                >
                  {createActivityMutation.isPending ? 'جاري الحفظ...' : 'حفظ النشاط'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
