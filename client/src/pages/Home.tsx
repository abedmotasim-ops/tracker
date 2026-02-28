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
import { Calendar, Users, TrendingUp, Plus, Camera, List, ArrowUp, ArrowDown, Wallet } from 'lucide-react';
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

  const handleCoverImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const base64 = event.target?.result as string;
      try {
        await uploadCoverImageMutation.mutateAsync({ imageData: base64, fileName: 'cover.jpg' });
        toast.success(t('coverImageUploaded'));
      } catch (error) {
        toast.error(t('failedToUploadCoverImage'));
      }
    };
    reader.readAsDataURL(file);
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  // Calculate stats for today only (not filtered by period)
  const calculateTodayStats = () => {
    if (!activitiesData) return { beneficiaries: 0, amount: 0 };

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const todayActivities = activitiesData.filter((a) => {
      const activityDate = new Date(a.date);
      activityDate.setHours(0, 0, 0, 0);
      return activityDate >= today && activityDate < tomorrow;
    });

    return {
      beneficiaries: todayActivities.reduce((sum, a) => sum + (Number(a.beneficiaries) || 0), 0),
      amount: todayActivities.reduce((sum, a) => sum + (Number(a.amount) || 0), 0),
    };
  };

  // This function should return stats for TODAY ONLY, regardless of period selection
  // The period selector is just for display/reference, not for filtering
  const beneficiariesStats = calculateTodayStats();
  const amountStats = calculateTodayStats();

  const getCurrentMonthActivities = () => {
    if (!activitiesData) return [];
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    return activitiesData.filter((a) => {
      const actDate = new Date(a.date);
      return actDate.getMonth() === currentMonth && actDate.getFullYear() === currentYear;
    });
  };

  const activityTypeLabels: Record<string, string> = {
    educational: 'تعليمي',
    health: 'صحي',
    social: 'اجتماعي',
    economic: 'اقتصادي',
    environmental: 'بيئي',
    cultural: 'ثقافي',
    humanitarian: 'إنساني',
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="flex flex-col items-center justify-center h-screen gap-4">
        <h1 className="text-3xl font-bold">{t('welcome')}</h1>
        <p className="text-gray-600">{t('loginRequired')}</p>
        <a href={getLoginUrl()} className="text-indigo-600 hover:underline">
          {t('login')}
        </a>
      </div>
    );
  }

  return (
    <div className={`p-6 space-y-6 ${getTextAlign(language)}`} dir={getTextDirection(language)}>
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
      <h1 className="text-3xl font-bold">{t('welcomeTitle')}, {user?.name || 'User'}</h1>
      <p className="text-gray-600">{t('welcomeDescription')}</p>
        </div>
        <div className="flex gap-2">
          <LanguageSwitcher />
          <Button onClick={logout} variant="outline">
            {t('logout')}
          </Button>
        </div>
      </div>

      {/* Cover Image Section */}
      <Card>
        <CardContent className="p-0 relative h-48 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg overflow-hidden">
          {coverImageUrl && (
            <img src={coverImageUrl} alt="Cover" className="w-full h-full object-cover" />
          )}
          <button
            onClick={triggerFileInput}
            className="absolute bottom-4 right-4 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition"
          >
            <Camera className="w-5 h-5 text-gray-800" />
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleCoverImageChange}
            className="hidden"
          />
        </CardContent>
      </Card>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Incoming Amounts */}
        <Card className="cursor-pointer hover:shadow-lg transition" onClick={() => navigate('/incoming-amounts')}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">المبالغ الواردة</CardTitle>
            <ArrowDown className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600" lang="en">
              $5,000
            </div>
            <p className="text-xs text-muted-foreground">إجمالي الواردات</p>
          </CardContent>
        </Card>

        {/* Outgoing Amounts */}
        <Card className="cursor-pointer hover:shadow-lg transition" onClick={() => navigate('/outgoing-amounts')}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">المبالغ الصادرة</CardTitle>
            <ArrowUp className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600" lang="en">
              $3,200
            </div>
            <p className="text-xs text-muted-foreground">إجمالي الصادرات</p>
          </CardContent>
        </Card>

        {/* Current Balance */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">الرصيد الحالي</CardTitle>
            <Wallet className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600" lang="en">
              $1,800
            </div>
            <p className="text-xs text-muted-foreground">الواردات - الصادرات</p>
          </CardContent>
        </Card>

        {/* Total Beneficiaries */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{t('totalBeneficiaries')}</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" lang="en">
              {formatNumberEnglish(beneficiariesStats.beneficiaries)}
            </div>
            <p className="text-xs text-muted-foreground">{t('today')}</p>
          </CardContent>
        </Card>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <Button onClick={() => navigate('/add-activity')} className="gap-2">
          <Plus className="h-4 w-4" />
          {t('addActivity')}
        </Button>
        <Button onClick={() => navigate('/activities')} variant="outline" className="gap-2">
          <List className="h-4 w-4" />
          {t('viewActivities')}
        </Button>
      </div>

      {/* Recent Activities */}
      <Card>
        <CardHeader>
          <CardTitle>{t('recentActivities')}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivities.slice(0, 5).map((activity) => (
              <div key={activity.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">{activity.title}</p>
                  <p className="text-sm text-gray-600" lang="en">{formatDateNumeric(new Date(activity.date))}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold" lang="en">{formatNumberEnglish(Number(activity.beneficiaries))} {t('beneficiaries')}</p>
                  <p className="text-sm text-gray-600" lang="en">${formatNumberEnglish(Number(Number(activity.amount).toFixed(2)))}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
