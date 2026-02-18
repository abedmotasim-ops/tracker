import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
import { formatDateNumeric, getTextAlign, getTextDirection, formatNumberEnglish } from '@/lib/dateFormatter';

type PeriodType = 'week' | 'two_weeks' | 'month' | 'six_months' | 'year' | 'all';

export default function Home() {
  const { user, loading, isAuthenticated, logout } = useAuth();
  const [, navigate] = useLocation();
  const { t, language } = useLanguage();
  const [recentActivities, setRecentActivities] = useState<any[]>([]);
  const [beneficiariesPeriod, setBeneficiariesPeriod] = useState<PeriodType>('month');
  const [amountPeriod, setAmountPeriod] = useState<PeriodType>('month');
  const [coverImageUrl, setCoverImageUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { data: activitiesData } = trpc.activities.list.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );

  const { data: statsData } = trpc.activities.getStats.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  const uploadCoverImageMutation = trpc.images.uploadCoverImage.useMutation();
  const { data: activeCoverImage } = trpc.images.getActiveCoverImage.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  useEffect(() => {
    if (activitiesData) {
      setRecentActivities(activitiesData);
    }
  }, [activitiesData]);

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

        toast.success(t('success'));
      };
      reader.readAsDataURL(file);
    } catch (error) {
      toast.error(t('error'));
    }
  };

  const calculatePeriodStats = (period: PeriodType) => {
    if (!activitiesData) return { beneficiaries: 0, amount: 0 };

    const now = new Date();
    let startDate = new Date();

    switch (period) {
      case 'week':
        startDate.setDate(now.getDate() - 6);
        break;
      case 'two_weeks':
        startDate.setDate(now.getDate() - 13);
        break;
      case 'month':
        startDate.setDate(1);
        break;
      case 'six_months':
        startDate.setMonth(now.getMonth() - 5);
        startDate.setDate(1);
        break;
      case 'year':
        startDate.setMonth(0);
        startDate.setDate(1);
        break;
      case 'all':
        startDate = new Date(0);
        break;
    }

    startDate.setHours(0, 0, 0, 0);
    now.setHours(0, 0, 0, 0);
    
    const filtered = activitiesData.filter((a) => {
      const activityDate = new Date(a.date);
      activityDate.setHours(0, 0, 0, 0);
      return activityDate >= startDate && activityDate <= now;
    });
    
    return {
      beneficiaries: filtered.reduce((sum, a) => sum + (a.beneficiaries || 0), 0),
      amount: filtered.reduce((sum, a) => sum + (a.amount || 0), 0),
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

  const textAlign = getTextAlign(language);
  const textDirection = getTextDirection(language);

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
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4" dir={textDirection}>
        <div className="max-w-md w-full text-center">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4" style={{ textAlign }}>{t('welcomeTitle')}</h1>
            <p className="text-gray-600 text-lg" style={{ textAlign }}>{t('welcomeDescription')}</p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 font-bold">✓</span>
                </div>
                <span style={{ textAlign: 'right' }}>{t('addNewActivity')}</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600 font-bold">✓</span>
                </div>
                <span style={{ textAlign: 'right' }}>{t('totalActivities')}</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <span className="text-purple-600 font-bold">✓</span>
                </div>
                <span style={{ textAlign: 'right' }}>{t('reports')}</span>
              </div>
            </div>

            <a href={getLoginUrl()} className="w-full">
              <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white">
                {language === 'ar' ? 'دخول' : language === 'en' ? 'Login' : 'Anmelden'}
              </Button>
            </a>
          </div>

          <div className="flex justify-center">
            <LanguageSwitcher />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100" dir={textDirection}>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleCoverImageClick}
              disabled={uploadCoverImageMutation.isPending}
              title={t('uploadCoverImage')}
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
          <div style={{ textAlign }}>
            <h1 className="text-2xl font-bold text-gray-900">{t('welcomeTitle')}</h1>
            <p className="text-gray-600">{language === 'ar' ? `مرحباً ${user?.name}` : language === 'en' ? `Hello ${user?.name}` : `Hallo ${user?.name}`}</p>
          </div>
        </div>

        {/* Cover Image Section */}
        {coverImageUrl && (
          <div className="mb-8 rounded-lg overflow-hidden shadow-lg">
            <img
              src={coverImageUrl}
              alt={t('uploadCoverImage')}
              className="w-full h-64 object-cover"
            />
          </div>
        )}

        {/* Activities Count Card */}
        <Card className="md:col-span-1 cursor-pointer hover:shadow-lg transition mb-8" onClick={() => navigate('/activities')}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium" style={{ textAlign }}>{t('totalActivities')}</CardTitle>
            <List className="h-4 w-4 text-indigo-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold" style={{ textAlign }}>
              {activitiesData?.filter((a: any) => {
                const actDate = new Date(a.date);
                const now = new Date();
                return actDate.getMonth() === now.getMonth() && actDate.getFullYear() === now.getFullYear();
              }).length || 0}
            </div>
            <p className="text-xs text-gray-500 mt-1" style={{ textAlign }}>{t('currentMonth')}</p>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium" style={{ textAlign }}>{t('monthlyActivities')}</CardTitle>
              <TrendingUp className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" style={{ textAlign }}>{formatNumberEnglish(statsData?.totalActivities || 0)}</div>
              <p className="text-xs text-gray-500 mt-1" style={{ textAlign }}>{t('currentMonth')}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium" style={{ textAlign }}>{t('monthlyActivities')}</CardTitle>
              <Calendar className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" style={{ textAlign }}>{formatNumberEnglish(getCurrentMonthActivities())}</div>
              <p className="text-xs text-gray-500 mt-1" style={{ textAlign }}>{t('currentMonth')}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium" style={{ textAlign }}>{t('totalBeneficiaries')}</CardTitle>
              <Users className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" style={{ textAlign }}>
                {formatNumberEnglish(beneficiariesStats.beneficiaries)}
              </div>
              <div className="mt-2">
                <label className="text-xs text-gray-600" style={{ textAlign }}>{t('period')}:</label>
                <Select value={beneficiariesPeriod} onValueChange={(value: any) => setBeneficiariesPeriod(value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="week">{t('week')}</SelectItem>
                    <SelectItem value="two_weeks">{t('twoWeeks')}</SelectItem>
                    <SelectItem value="month">{t('month')}</SelectItem>
                    <SelectItem value="six_months">{t('sixMonths')}</SelectItem>
                    <SelectItem value="year">{t('year')}</SelectItem>
                    <SelectItem value="all">{t('all')}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium" style={{ textAlign }}>{t('totalAmount')}</CardTitle>
              <TrendingUp className="h-4 w-4 text-indigo-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" style={{ textAlign }}>
                ${formatNumberEnglish(Math.round((amountStats.amount / 100) * 100) / 100)}
              </div>
              <div className="mt-2">
                <label className="text-xs text-gray-600" style={{ textAlign }}>{t('period')}:</label>
                <Select value={amountPeriod} onValueChange={(value: any) => setAmountPeriod(value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="week">{t('week')}</SelectItem>
                    <SelectItem value="two_weeks">{t('twoWeeks')}</SelectItem>
                    <SelectItem value="month">{t('month')}</SelectItem>
                    <SelectItem value="six_months">{t('sixMonths')}</SelectItem>
                    <SelectItem value="year">{t('year')}</SelectItem>
                    <SelectItem value="all">{t('all')}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activities */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle style={{ textAlign }}>{t('recentActivities')}</CardTitle>
          </CardHeader>
          <CardContent>
            {recentActivities.length === 0 ? (
              <p className="text-gray-600" style={{ textAlign }}>{t('noData')}</p>
            ) : (
              <div className="space-y-4">
                {recentActivities.slice(0, 5).map((activity) => (
                  <div key={activity.id} className="border-b pb-4 last:border-b-0">
                    <div className="flex items-center justify-between">
                      <div style={{ textAlign }}>
                        <p className="font-semibold">{activity.location}</p>
                        <p className="text-sm text-gray-600">{formatDateNumeric(activity.date)}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">${(activity.amount / 100).toFixed(2)}</p>
                        <p className="text-sm text-gray-600">{activity.beneficiaries} {t('beneficiaries')}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <Button
              onClick={() => navigate('/activities')}
              className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700"
            >
              {t('viewMore')}
            </Button>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-4 mt-8">
          <Button
            onClick={() => navigate('/add-activity')}
            className="flex-1 bg-indigo-600 hover:bg-indigo-700 gap-2"
          >
            <Plus className="w-4 h-4" />
            {t('addNewActivity')}
          </Button>
          <Button
            onClick={() => navigate('/activities')}
            variant="outline"
            className="flex-1 gap-2"
          >
            <List className="w-4 h-4" />
            {t('activities')}
          </Button>
          <Button
            onClick={() => navigate('/statistics')}
            variant="outline"
            className="flex-1 gap-2"
          >
            <TrendingUp className="w-4 h-4" />
            {t('statistics')}
          </Button>
          <Button
            onClick={() => navigate('/reports')}
            variant="outline"
            className="flex-1 gap-2"
          >
            <Calendar className="w-4 h-4" />
            {t('reports')}
          </Button>
        </div>

        {/* Language Switcher */}
        <div className="mt-8 flex justify-center">
          <LanguageSwitcher />
        </div>
      </div>
    </div>
  );
}
