import { useLocation } from 'wouter';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { trpc } from '@/lib/trpc';
import { Loader2 } from 'lucide-react';

const activityTypeLabels: Record<string, { label: string; icon: string; color: string }> = {
  food: { label: 'طعام', icon: '🍲', color: 'bg-orange-100 text-orange-700' },
  water: { label: 'مياه', icon: '💧', color: 'bg-blue-100 text-blue-700' },
  medical: { label: 'نقطة طبية', icon: '⚕️', color: 'bg-red-100 text-red-700' },
  education: { label: 'مدرسة', icon: '📚', color: 'bg-green-100 text-green-700' },
  food_packages: { label: 'طرود غذائية', icon: '📦', color: 'bg-yellow-100 text-yellow-700' },
  health_packages: { label: 'طرود صحية', icon: '🏥', color: 'bg-pink-100 text-pink-700' },
  other: { label: 'أخرى', icon: '📌', color: 'bg-gray-100 text-gray-700' },
};

export default function Statistics() {
  const [, navigate] = useLocation();
  const { data: stats, isLoading } = trpc.activities.getStats.useQuery();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-indigo-600 mx-auto mb-4" />
          <p className="text-gray-600">جاري تحميل الإحصائيات...</p>
        </div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 text-right">الإحصائيات</h1>
            <p className="text-gray-600 mt-2 text-right">لا توجد بيانات حالياً</p>
          </div>
        </div>
      </div>
    );
  }

  const formatAmount = (amount: number) => {
    return (amount / 100).toLocaleString('ar-SA', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <Button
            variant="outline"
            onClick={() => navigate('/')}
            className="gap-2 mb-4"
          >
            ← العودة للرئيسية
          </Button>
          <h1 className="text-3xl font-bold text-gray-900 text-right">الإحصائيات</h1>
          <p className="text-gray-600 mt-2 text-right">ملخص شامل لجميع النشاطات والمبادرات</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="shadow-lg">
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-gray-600 text-sm mb-2">إجمالي النشاطات</p>
                <p className="text-4xl font-bold text-indigo-600">{stats.totalActivities}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-gray-600 text-sm mb-2">إجمالي المستفيدين</p>
                <p className="text-4xl font-bold text-green-600">{stats.totalBeneficiaries.toLocaleString('ar-SA')}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-gray-600 text-sm mb-2">إجمالي القيمة</p>
                <p className="text-4xl font-bold text-blue-600">${formatAmount(stats.totalAmount)}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Statistics by Type */}
        <Card className="shadow-lg">
          <CardHeader className="text-right">
            <CardTitle>الإحصائيات حسب النوع</CardTitle>
            <CardDescription>تفصيل النشاطات والمستفيدين والقيم حسب كل نوع</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(stats.byType).map(([type, data]) => {
                const typeInfo = activityTypeLabels[type];
                return (
                  <div key={type} className={`p-6 rounded-lg ${typeInfo.color} border-r-4 border-current`}>
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
                      <div className="text-right md:text-left">
                        <p className="text-sm opacity-75">النوع</p>
                        <p className="text-2xl font-bold">
                          {typeInfo.icon} {typeInfo.label}
                        </p>
                      </div>
                      <div className="text-right md:text-left">
                        <p className="text-sm opacity-75">عدد النشاطات</p>
                        <p className="text-2xl font-bold">{data.count}</p>
                      </div>
                      <div className="text-right md:text-left">
                        <p className="text-sm opacity-75">عدد المستفيدين</p>
                        <p className="text-2xl font-bold">{data.beneficiaries.toLocaleString('ar-SA')}</p>
                      </div>
                      <div className="text-right md:text-left">
                        <p className="text-sm opacity-75">إجمالي القيمة</p>
                        <p className="text-2xl font-bold">${formatAmount(data.amount)}</p>
                      </div>
                      <div className="text-right md:text-left">
                        <p className="text-sm opacity-75">متوسط القيمة</p>
                        <p className="text-2xl font-bold">
                          ${formatAmount((data as any).count > 0 ? (data as any).amount / (data as any).count : 0)}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Percentage Distribution */}
        <Card className="shadow-lg mt-8">
          <CardHeader className="text-right">
            <CardTitle>توزيع النشاطات</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries((stats as any).byType).map(([type, data]: [string, any]) => {
                const typeInfo = activityTypeLabels[type] || { label: type, icon: '📌', color: 'bg-gray-100 text-gray-700' };
                const percentage = (stats as any).totalActivities > 0 ? (data.count / (stats as any).totalActivities) * 100 : 0;
                return (
                  <div key={type}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-700">
                        {typeInfo.icon} {typeInfo.label}
                      </span>
                      <span className="font-bold">{percentage.toFixed(1)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className={`h-3 rounded-full ${typeInfo.color.split(' ')[0]}`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
