import React, { useState } from 'react';
import { useLocation, useRoute } from 'wouter';
import { useLanguage } from '@/hooks/useLanguage';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ChevronLeft, Upload, X, Calendar, Clock, Users } from 'lucide-react';

const AddActivityForm: React.FC = () => {
  const [, navigate] = useLocation();
  const [match, params] = useRoute('/add-activity/:type');
  const { t } = useLanguage();

  const activityType = params?.type || 'food';
  const [formData, setFormData] = useState({
    date: '',
    campName: activityType === 'food' ? '' : undefined,
    quantity: '',
    location: activityType !== 'food' ? '' : undefined,
    amount: '',
    beneficiaries: '',
    startTime: '',
    endTime: '',
    teamMembers: [] as string[],
    notes: '',
    medicines: [] as { name: string; quantity: number }[],
    incentives: activityType === 'medical' || activityType === 'education' ? '' : undefined,
    files: [] as File[],
  });

  const teamMembersOptions = ['معتصم بالله', 'شرين', 'عبد الرحمن', 'نبيل', 'نهاية'];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleTeamMemberToggle = (member: string) => {
    setFormData(prev => ({
      ...prev,
      teamMembers: prev.teamMembers.includes(member)
        ? prev.teamMembers.filter(m => m !== member)
        : [...prev.teamMembers, member],
    }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setFormData(prev => ({ ...prev, files: [...prev.files, ...files] }));
  };

  const handleRemoveFile = (index: number) => {
    setFormData(prev => ({ ...prev, files: prev.files.filter((_, i) => i !== index) }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', { activityType, ...formData });
    navigate('/activities');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <button onClick={() => navigate('/')} className="flex items-center gap-2 text-indigo-600 mb-4">
          <ChevronLeft className="w-5 h-5" /> {t('back')}
        </button>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{t('addActivity')}</h1>

        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 space-y-6">
          {/* Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Calendar className="w-4 h-4 inline mr-2" /> {t('date')}
            </label>
            <Input type="date" name="date" value={formData.date} onChange={handleInputChange} required />
          </div>

          {/* Camp Name (Food Only) */}
          {activityType === 'food' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">اسم المخيم</label>
              <Input
                type="text"
                name="campName"
                value={formData.campName || ''}
                onChange={handleInputChange}
                placeholder="أدخل اسم المخيم"
                required
              />
            </div>
          )}

          {/* Quantity/Location */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {activityType === 'food' ? 'الكمية/المقادير' : t('location')}
            </label>
            <Input
              type={activityType === 'food' ? 'number' : 'text'}
              name={activityType === 'food' ? 'quantity' : 'location'}
              value={activityType === 'food' ? formData.quantity : formData.location || ''}
              onChange={handleInputChange}
              placeholder={activityType === 'food' ? '100 صنية رز' : t('enter_location')}
              required
            />
          </div>

          {/* Amount and Beneficiaries */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t('amount')}</label>
              <Input type="number" name="amount" value={formData.amount} onChange={handleInputChange} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{t('beneficiaries')}</label>
              <Input type="number" name="beneficiaries" value={formData.beneficiaries} onChange={handleInputChange} />
            </div>
          </div>

          {/* Time */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Clock className="w-4 h-4 inline mr-2" /> وقت البداية
              </label>
              <Input type="time" name="startTime" value={formData.startTime} onChange={handleInputChange} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">وقت النهاية</label>
              <Input type="time" name="endTime" value={formData.endTime} onChange={handleInputChange} />
            </div>
          </div>

          {/* Incentives (Medical & Education) */}
          {(activityType === 'medical' || activityType === 'education') && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">أجور وحوافز</label>
              <Input
                type="number"
                name="incentives"
                value={formData.incentives || ''}
                onChange={handleInputChange}
                placeholder="أدخل المبلغ"
              />
              <Textarea
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                placeholder="ملاحظات حول الحوافز"
                rows={2}
                className="mt-2"
              />
            </div>
          )}

          {/* Team Members */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              <Users className="w-4 h-4 inline mr-2" /> أعضاء الفريق
            </label>
            <div className="grid grid-cols-2 gap-3">
              {teamMembersOptions.map(member => (
                <label key={member} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.teamMembers.includes(member)}
                    onChange={() => handleTeamMemberToggle(member)}
                    className="w-4 h-4 rounded"
                  />
                  <span className="text-sm text-gray-700">{member}</span>
                </label>
              ))}
            </div>
          </div>

          {/* File Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Upload className="w-4 h-4 inline mr-2" /> المرفقات
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-indigo-500">
              <input
                type="file"
                multiple
                onChange={handleFileUpload}
                accept=".pdf,.jpg,.jpeg,.png"
                className="hidden"
                id="file-upload"
              />
              <label htmlFor="file-upload" className="cursor-pointer">
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600">اضغط لتحميل الملفات</p>
              </label>
            </div>
            {formData.files.length > 0 && (
              <div className="mt-4 space-y-2">
                {formData.files.map((file, index) => (
                  <div key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded">
                    <span className="text-sm text-gray-700">{file.name}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveFile(index)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">ملاحظات</label>
            <Textarea
              name="notes"
              value={formData.notes}
              onChange={handleInputChange}
              placeholder="أدخل الملاحظات الإضافية"
              rows={4}
            />
          </div>

          {/* Submit Buttons */}
          <div className="flex gap-4 pt-6">
            <Button type="submit" className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white">
              {t('save')}
            </Button>
            <Button type="button" onClick={() => navigate('/activities')} variant="outline" className="flex-1">
              {t('cancel')}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddActivityForm;
