import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useLocation } from 'wouter';
import { useAuth } from '@/_core/hooks/useAuth';
import { getLoginUrl } from '@/const';
import { useLanguage } from '@/hooks/useLanguage';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { trpc } from '@/lib/trpc';
import { Calendar, Users, TrendingUp, Plus } from 'lucide-react';

export default function Home() {
  const { user, loading, isAuthenticated, logout } = useAuth();
  const [, navigate] = useLocation();
  const { t, isArabic } = useLanguage();
  const [recentActivities, setRecentActivities] = useState<any[]>([]);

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

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-right">إجمالي النشاطات</CardTitle>
              <TrendingUp className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-right">{statsData?.totalActivities || 0}</div>
              <p className="text-xs text-gray-500 text-right">النشاطات المسجلة</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-right">إجمالي المستفيدين</CardTitle>
              <Users className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-right">{statsData?.totalBeneficiaries || 0}</div>
              <p className="text-xs text-gray-500 text-right">المستفيدون من النشاطات</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-right">القيمة الإجمالية</CardTitle>
              <Calendar className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-right">
                {(statsData?.totalAmount || 0) / 100} USD
              </div>
              <p className="text-xs text-gray-500 text-right">القيمة المالية للنشاطات</p>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="mb-8">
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
