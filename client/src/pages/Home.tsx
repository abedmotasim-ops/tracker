import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useLocation } from 'wouter';
import { useAuth } from '@/_core/hooks/useAuth';
import { getLoginUrl } from '@/const';
import { useLanguage } from '@/hooks/useLanguage';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { trpc } from '@/lib/trpc';
import { Calendar, Users, TrendingUp, Plus, Camera, List } from 'lucide-react';
import { toast } from 'sonner';
import { useRef } from 'react';

type PeriodType = 'week' | 'two_weeks' | 'month' | 'six_months' | 'year' | 'all';

export default function Home() {
  const { user, loading, isAuthenticated, logout } = useAuth();
  const [, navigate] = useLocation();
  const { t, isArabic } = useLanguage();
  const [recentActivities, setRecentActivities] = useState<any[]>([]);
  const [beneficiariesPeriod, setBeneficiariesPeriod] = useState<PeriodType>('month');
  const [amountPeriod, setAmountPeriod] = useState<PeriodType>('month');

  const { data: activitiesData, isLoading: activitiesLoading } = trpc.activities.list.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );

  const { data: statsData } = trpc.activities.getStats.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  useEffect(() => {
    if (activitiesData) {
      setRecentActivities(activitiesData);
    }
  }, [activitiesData]);

  const fileInputRef: any = useRef<HTMLInputElement>(null);
  const [coverImageUrl, setCoverImageUrl] = useState<string | null>(null);
  const uploadCoverImageMutation = trpc.images.uploadCoverImage.useMutation();
  const { data: activeCoverImage } = trpc.images.getActiveCoverImage.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  useEffect(() => {
    if (activeCoverImage?.imageUrl) {
      setCoverImageUrl(activeCoverImage.imageUrl);
    }
  }, [activeCoverImage]);

  const handleCoverImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleCoverImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const reader = new FileReader();
      reader.onload = async (event) => {
        const base64 = event.target?.result as string;
        const base64Data = base64.split(',')[1];

        await uploadCoverImageMutation.mutateAsync({
          imageData: base64Data,
          fileName: file.name,
          mimeType: file.type,
          fileSize: file.size,
        });

        toast.success('تم رفع صورة الغلاف بنجاح');
      };
      reader.readAsDataURL(file);
    } catch (error) {
      toast.error('فشل رفع صورة الغلاف');
    }
  };

  const calculatePeriodStats = (period: PeriodType) => {
    if (!activitiesData) return { beneficiaries: 0, amount: 0 };

    const now = new Date();
    let startDate = new Date();

    switch (period) {
      case 'week':
        startDate.setDate(now.getDate() - 7);
        break;
      case 'two_weeks':
        startDate.setDate(now.getDate() - 14);
        break;
      case 'month':
        startDate.setMonth(now.getMonth() - 1);
        break;
      case 'six_months':
        startDate.setMonth(now.getMonth() - 6);
        break;
      case 'year':
        startDate.setFullYear(now.getFullYear() - 1);
        break;
      case 'all':
        startDate = new Date(0);
        break;
    }

    const filtered = activitiesData.filter((a) => new Date(a.date) >= startDate);
    return {
      beneficiaries: filtered.reduce((sum, a) => sum + a.beneficiaries, 0),
      amount: filtered.reduce((sum, a) => sum + a.amount, 0),
    };
  };

  const beneficiariesStats = calculatePeriodStats(beneficiariesPeriod);
  const amountStats = calculatePeriodStats(amountPeriod);

  const getCurrentMonthActivities = () => {
    if (!activitiesData) return 0;
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    return activitiesData.filter((a) => {
      const date = new Date(a.date);
      return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
    }).length;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">{t('loading')}</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
        <div className="max-w-md w-full text-center">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4 text-right">{t('welcomeTitle')}</h1>
            <p className="text-gray-600 text-lg text-right">{t('welcomeDescription')}</p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 font-bold">✓</span>
                </div>
                <p className="text-gray-700 text-right">تسجيل النشاطات اليومية بسهولة</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600 font-bold">✓</span>
                </div>
                <p className="text-gray-700 text-right">رفع الفواتير والمستندات</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-purple-600 font-bold">✓</span>
                </div>
                <p className="text-gray-700 text-right">إحصائيات وتقارير شهرية</p>
              </div>
            </div>

            <a href={getLoginUrl()}>
              <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white">
                دخول الآن
              </Button>
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header with Language Switcher */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            <Button
              variant="ghost"
              size="icon"
              className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
              title="رفع صورة الغلاف"
              onClick={handleCoverImageClick}
              disabled={uploadCoverImageMutation.isPending}
            >
              <Camera className="w-5 h-5" />
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleCoverImageChange}
              className="hidden"
            />
            <Button
              variant="outline"
              onClick={() => logout()}
              className="text-red-600 hover:text-red-700"
            >
              {t('logout')}
            </Button>
          </div>
          <div className="text-right">
            <h1 className="text-2xl font-bold text-gray-900">{t('welcomeTitle')}</h1>
            <p className="text-gray-600">مرحباً {user?.name}</p>
          </div>
        </div>
      </div>

      {/* Cover Image Section */}
      {coverImageUrl && (
        <div className="mb-8 rounded-lg overflow-hidden shadow-lg">
          <img
            src={coverImageUrl}
            alt="صورة الغلاف"
            className="w-full h-64 object-cover"
          />
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Activities Count Card */}
        <Card className="md:col-span-1 cursor-pointer hover:shadow-lg transition" onClick={() => navigate('/activities')}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-right">إجمالي النشاطات</CardTitle>
            <List className="h-4 w-4 text-indigo-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-right">
              {activitiesData?.filter((a: any) => {
                const actDate = new Date(a.date);
                const now = new Date();
                return actDate.getMonth() === now.getMonth() && actDate.getFullYear() === now.getFullYear();
              }).length || 0}
            </div>
            <p className="text-xs text-gray-500 text-right mt-1">انقر لعرض جميع النشاطات</p>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-right">النشاطات الشهرية</CardTitle>
              <TrendingUp className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-right">{statsData?.totalActivities || 0}</div>
              <p className="text-xs text-gray-500 text-right">النشاطات المسجلة</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-right">النشاطات الشهرية</CardTitle>
              <Calendar className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-right">{getCurrentMonthActivities()}</div>
              <p className="text-xs text-gray-500 text-right">خلال الشهر الجاري</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start mb-2">
                <Users className="h-4 w-4 text-green-600" />
                <CardTitle className="text-sm font-medium text-right">إجمالي المستفيدين</CardTitle>
              </div>
              <Select value={beneficiariesPeriod} onValueChange={(value: any) => setBeneficiariesPeriod(value)}>
                <SelectTrigger className="h-8 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="week">أسبوع</SelectItem>
                  <SelectItem value="two_weeks">أسبوعين</SelectItem>
                  <SelectItem value="month">شهر</SelectItem>
                  <SelectItem value="six_months">6 شهور</SelectItem>
                  <SelectItem value="year">سنة</SelectItem>
                  <SelectItem value="all">كامل الفترة</SelectItem>
                </SelectContent>
              </Select>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-right">{beneficiariesStats.beneficiaries}</div>
              <p className="text-xs text-gray-500 text-right">المستفيدون من النشاطات</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start mb-2">
                <Calendar className="h-4 w-4 text-purple-600" />
                <CardTitle className="text-sm font-medium text-right">القيمة الإجمالية</CardTitle>
              </div>
              <Select value={amountPeriod} onValueChange={(value: any) => setAmountPeriod(value)}>
                <SelectTrigger className="h-8 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="week">أسبوع</SelectItem>
                  <SelectItem value="two_weeks">أسبوعين</SelectItem>
                  <SelectItem value="month">شهر</SelectItem>
                  <SelectItem value="six_months">6 شهور</SelectItem>
                  <SelectItem value="year">سنة</SelectItem>
                  <SelectItem value="all">كامل الفترة</SelectItem>
                </SelectContent>
              </Select>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-right">
                {(amountStats.amount / 100).toLocaleString('ar-SA')} USD
              </div>
              <p className="text-xs text-gray-500 text-right">القيمة المالية للنشاطات</p>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="mb-8 flex gap-4">
          <Button
            onClick={() => navigate('/add-activity')}
            className="bg-indigo-600 hover:bg-indigo-700 text-white"
          >
            <Plus className="mr-2 h-4 w-4" />
            {t('addNewActivity')}
          </Button>
        </div>

        {/* Recent Activities */}
        <Card>
          <CardHeader className="text-right">
            <CardTitle>{t('recentActivities')}</CardTitle>
            <CardDescription>آخر 10 نشاطات مسجلة</CardDescription>
          </CardHeader>
          <CardContent>
            {activitiesLoading ? (
              <div className="text-center py-8">
                <p className="text-gray-500">جاري التحميل...</p>
              </div>
            ) : recentActivities.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-500">{t('noData')}</p>
              </div>
            ) : (
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div
                    key={activity.id}
                    className="border rounded-lg p-4 hover:shadow-md transition"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div className="text-right flex-1">
                        <h3 className="font-semibold text-gray-900">{activity.type}</h3>
                        <p className="text-sm text-gray-600">
                          {new Date(activity.date).toLocaleDateString('ar-SA')}
                        </p>
                      </div>
                      <div className="text-left">
                        <p className="font-semibold text-indigo-600">
                          {activity.amount / 100} {activity.currency}
                        </p>
                        <p className="text-sm text-gray-600">{activity.beneficiaries} مستفيد</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-700 text-right mb-2">📍 {activity.location}</p>
                    {activity.description && (
                      <p className="text-sm text-gray-600 text-right">{activity.description}</p>
                    )}
                  </div>
                ))}

                <Button
                  onClick={() => navigate('/activities')}
                  variant="outline"
                  className="w-full mt-4"
                >
                  {t('viewMore')}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
