import { useState } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { trpc } from '@/lib/trpc';
import { Loader2, ArrowLeft, Mail, User, Shield } from 'lucide-react';
import { toast } from 'sonner';
import { useLanguage } from '@/hooks/useLanguage';
import { getTextAlign } from '@/lib/dateFormatter';

export default function AddMember() {
  const [, navigate] = useLocation();
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({
    email: '',
    name: '',
    role: 'user' as 'admin' | 'user',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const textAlign = getTextAlign(language);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRoleChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      role: value as 'admin' | 'user',
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.email.trim()) {
      toast.error(t('invalidEmail'));
      return;
    }

    if (!formData.name.trim()) {
      toast.error(t('required'));
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error(t('invalidEmail'));
      return;
    }

    setIsSubmitting(true);

    try {
      // Note: This is a placeholder for the actual API call
      // The actual implementation would depend on your backend
      toast.success(t('success'));
      
      // Reset form
      setFormData({
        email: '',
        name: '',
        role: 'user',
      });

      // Navigate back to members page after a short delay
      setTimeout(() => {
        navigate('/members');
      }, 1000);
    } catch (error) {
      toast.error(t('error'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Back Button */}
        <Button
          variant="outline"
          onClick={() => navigate('/members')}
          className="gap-2 mb-6"
          style={{ textAlign }}
        >
          <ArrowLeft className="w-4 h-4" />
          {language === 'ar' ? 'العودة للأعضاء' : language === 'en' ? 'Back to Members' : 'Zurück zu Mitgliedern'}
        </Button>

        {/* Main Card */}
        <Card className="shadow-lg">
          <CardHeader className="bg-gradient-to-r from-indigo-600 to-indigo-700 text-white">
            <CardTitle style={{ textAlign }}>
              {language === 'ar' ? 'إضافة عضو جديد' : language === 'en' ? 'Add New Member' : 'Neues Mitglied hinzufügen'}
            </CardTitle>
          </CardHeader>

          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Field */}
              <div>
                <Label htmlFor="email" style={{ textAlign }} className="flex items-center gap-2 mb-2">
                  <Mail className="w-4 h-4" />
                  {t('invalidEmail') === 'بريد إلكتروني غير صحيح' ? 'البريد الإلكتروني' : 'Email'}
                </Label>
                <Input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder={language === 'ar' ? 'example@email.com' : 'example@email.com'}
                  className="w-full"
                  dir="ltr"
                  disabled={isSubmitting}
                />
                <p className="text-sm text-gray-500 mt-1" style={{ textAlign }}>
                  {language === 'ar' ? 'أدخل البريد الإلكتروني الفريد للعضو' : language === 'en' ? 'Enter the unique email for the member' : 'Geben Sie die eindeutige E-Mail des Mitglieds ein'}
                </p>
              </div>

              {/* Name Field */}
              <div>
                <Label htmlFor="name" style={{ textAlign }} className="flex items-center gap-2 mb-2">
                  <User className="w-4 h-4" />
                  {t('memberName')}
                </Label>
                <Input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder={language === 'ar' ? 'اسم العضو' : language === 'en' ? 'Member name' : 'Mitgliedername'}
                  className="w-full"
                  disabled={isSubmitting}
                />
                <p className="text-sm text-gray-500 mt-1" style={{ textAlign }}>
                  {language === 'ar' ? 'أدخل اسم العضو الكامل' : language === 'en' ? 'Enter the full name of the member' : 'Geben Sie den vollständigen Namen des Mitglieds ein'}
                </p>
              </div>

              {/* Role Field */}
              <div>
                <Label htmlFor="role" style={{ textAlign }} className="flex items-center gap-2 mb-2">
                  <Shield className="w-4 h-4" />
                  {t('role')}
                </Label>
                <Select value={formData.role} onValueChange={handleRoleChange} disabled={isSubmitting}>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="user">
                      {language === 'ar' ? 'مستخدم عادي' : language === 'en' ? 'Regular User' : 'Normaler Benutzer'}
                    </SelectItem>
                    <SelectItem value="admin">
                      {language === 'ar' ? 'مسؤول' : language === 'en' ? 'Administrator' : 'Administrator'}
                    </SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-sm text-gray-500 mt-1" style={{ textAlign }}>
                  {language === 'ar' ? 'اختر دور العضو في النظام' : language === 'en' ? 'Select the member role in the system' : 'Wählen Sie die Rolle des Mitglieds im System'}
                </p>
              </div>

              {/* Role Description */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-gray-700" style={{ textAlign }}>
                  <strong>
                    {language === 'ar' ? 'الأدوار:' : language === 'en' ? 'Roles:' : 'Rollen:'}
                  </strong>
                </p>
                <ul className="text-sm text-gray-600 mt-2 space-y-1" style={{ textAlign }}>
                  <li>
                    <strong>{t('admin')}</strong>: {language === 'ar' ? 'يمكنه إدارة جميع البيانات والأعضاء' : language === 'en' ? 'Can manage all data and members' : 'Kann alle Daten und Mitglieder verwalten'}
                  </li>
                  <li>
                    <strong>{t('user')}</strong>: {language === 'ar' ? 'يمكنه إضافة وتعديل نشاطاته فقط' : language === 'en' ? 'Can only add and edit their own activities' : 'Kann nur ihre eigenen Aktivitäten hinzufügen und bearbeiten'}
                  </li>
                </ul>
              </div>

              {/* Buttons */}
              <div className="flex gap-4 justify-end pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate('/members')}
                  disabled={isSubmitting}
                >
                  {t('cancel')}
                </Button>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-indigo-600 hover:bg-indigo-700 gap-2"
                >
                  {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  {language === 'ar' ? 'إضافة العضو' : language === 'en' ? 'Add Member' : 'Mitglied hinzufügen'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Info Card */}
        <Card className="mt-6 bg-blue-50 border-blue-200">
          <CardContent className="p-4">
            <p className="text-sm text-gray-700" style={{ textAlign }}>
              <strong>
                {language === 'ar' ? 'ملاحظة:' : language === 'en' ? 'Note:' : 'Hinweis:'}
              </strong>
              {' '}
              {language === 'ar' ? 'سيتم إرسال رابط دعوة للعضو الجديد عبر البريد الإلكتروني' : language === 'en' ? 'An invitation link will be sent to the new member via email' : 'Ein Einladungslink wird an das neue Mitglied per E-Mail gesendet'}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
