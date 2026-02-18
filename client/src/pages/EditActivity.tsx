import { useState, useEffect } from 'react';
import { useLocation, useParams } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';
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

export default function EditActivity() {
  const [, navigate] = useLocation();
  const { id } = useParams();
  const activityId = parseInt(id as string);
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
    customActivityType: '',
  });

  const [isLoading, setIsLoading] = useState(true);

  // Fetch activity data
  const { data: activity, isLoading: isLoadingActivity } = trpc.activities.getById.useQuery(
    { id: activityId }
  );

  useEffect(() => {
    if (activity) {
      setFormData({
        type: activity.type,
        date: new Date(activity.date).toISOString().split('T')[0],
        location: activity.location,
        locationCoordinates: activity.locationCoordinates || '',
        beneficiaries: activity.beneficiaries.toString(),
        amount: (activity.amount / 100).toString(),
        currency: activity.currency,
        description: activity.description || '',
        quantity: activity.quantity || '',
        startTime: activity.startTime || '',
        endTime: activity.endTime || '',
        teamMembers: activity.teamMembers ? JSON.parse(activity.teamMembers) : [],
        customActivityType: '',
      });
      setIsLoading(false);
    }
  }, [activity]);

  useEffect(() => {
    if (!isLoadingActivity && !activity) {
      toast.error('فشل تحميل بيانات النشاط');
      navigate('/activities');
    }
  }, [isLoadingActivity, activity, navigate]);

  const updateActivityMutation = trpc.activities.update.useMutation({
    onSuccess: () => {
      toast.success('تم تحديث النشاط بنجاح');
      navigate('/activities');
    },
    onError: (error: any) => {
      toast.error(error.message || 'حدث خطأ أثناء تحديث النشاط');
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

    const finalDescription = formData.type === 'other' && formData.customActivityType
      ? `${formData.description ? formData.description + ' - ' : ''}نوع النشاط: ${formData.customActivityType}`
      : formData.description;

    updateActivityMutation.mutate({
      id: activityId,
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

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-indigo-600 mx-auto mb-4" />
          <p className="text-gray-600">جاري تحميل بيانات النشاط...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <div className="flex justify-between items-start mb-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate('/activities')}
              className="text-indigo-600 hover:text-indigo-700"
            >
              ← العودة للنشاطات
            </Button>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 text-right">تعديل النشاط</h1>
          <p className="text-gray-600 mt-2 text-right">قم بتحديث معلومات النشاط</p>
        </div>

        <Card className="shadow-lg">
          <CardHeader className="text-right">
            <CardTitle>تفاصيل النشاط</CardTitle>
            <CardDescription>عدّل معلومات النشاط</CardDescription>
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
                          : 'border-gray-200 hover:border-indigo-300'
                      }`}
                    >
                      <div className="text-2xl mb-2">{type.icon}</div>
                      <div className="text-sm font-medium">{type.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Type for Other */}
              {isOtherSelected && (
                <div>
                  <Label htmlFor="customType" className="text-right block mb-2">
                    نوع النشاط الآخر
                  </Label>
                  <Input
                    id="customType"
                    placeholder="أدخل نوع النشاط"
                    value={formData.customActivityType}
                    onChange={(e) => setFormData({ ...formData, customActivityType: e.target.value })}
                    className="text-right"
                    dir="rtl"
                  />
                </div>
              )}

              {/* Date */}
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
                />
              </div>

              {/* Time */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="startTime" className="text-right block mb-2">
                    وقت البدء
                  </Label>
                  <Input
                    id="startTime"
                    type="time"
                    value={formData.startTime}
                    onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                    className="ltr-input"
                    lang="en"
                  />
                </div>
                <div>
                  <Label htmlFor="endTime" className="text-right block mb-2">
                    وقت الانتهاء
                  </Label>
                  <Input
                    id="endTime"
                    type="time"
                    value={formData.endTime}
                    onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                    className="ltr-input"
                    lang="en"
                  />
                </div>
              </div>

              {/* Location */}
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
                  dir="rtl"
                />
              </div>

              {/* Beneficiaries and Amount */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="beneficiaries" className="text-right block mb-2">
                    عدد المستفيدين
                  </Label>
                  <Input
                    id="beneficiaries"
                    type="number"
                    placeholder="0"
                    value={formData.beneficiaries}
                    onChange={(e) => setFormData({ ...formData, beneficiaries: e.target.value })}
                    className="ltr-input"
                    lang="en"
                  />
                </div>
                <div>
                  <Label htmlFor="amount" className="text-right block mb-2">
                    القيمة المالية
                  </Label>
                  <Input
                    id="amount"
                    type="number"
                    placeholder="0"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    className="ltr-input"
                    lang="en"
                  />
                </div>
              </div>

              {/* Currency */}
              <div>
                <Label htmlFor="currency" className="text-right block mb-2">
                  العملة
                </Label>
                <Select value={formData.currency} onValueChange={(value) => setFormData({ ...formData, currency: value })}>
                  <SelectTrigger id="currency">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="USD">USD</SelectItem>
                    <SelectItem value="EUR">EUR</SelectItem>
                    <SelectItem value="GBP">GBP</SelectItem>
                    <SelectItem value="AED">AED</SelectItem>
                    <SelectItem value="SAR">SAR</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Description */}
              <div>
                <Label htmlFor="description" className="text-right block mb-2">
                  الوصف
                </Label>
                <Textarea
                  id="description"
                  placeholder="أدخل وصف النشاط"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="text-right"
                  dir="rtl"
                  rows={4}
                />
              </div>

              {/* Quantity */}
              <div>
                <Label htmlFor="quantity" className="text-right block mb-2">
                  الكمية
                </Label>
                <Input
                  id="quantity"
                  placeholder="أدخل الكمية"
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                  className="text-right"
                  dir="rtl"
                />
              </div>

              {/* Team Members */}
              <div>
                <Label className="text-right block mb-3">أعضاء الفريق</Label>
                <div className="grid grid-cols-2 gap-4">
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

              {/* Submit Button */}
              <div className="flex gap-4 pt-6">
                <Button
                  type="submit"
                  className="flex-1 bg-indigo-600 hover:bg-indigo-700"
                  disabled={updateActivityMutation.isPending}
                >
                  {updateActivityMutation.isPending ? 'جاري التحديث...' : 'تحديث النشاط'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate('/activities')}
                  className="flex-1"
                >
                  إلغاء
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
