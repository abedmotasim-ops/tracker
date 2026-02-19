import { useState, useMemo } from 'react';
import { useLocation } from 'wouter';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { trpc } from '@/lib/trpc';
import { Loader2, Calendar } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { formatDateEnglishNumeric, getTextAlign, formatNumberEnglish } from '@/lib/dateFormatter';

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
  const { t, language } = useLanguage();
  const [filterType, setFilterType] = useState('all');
  const [filterDateFrom, setFilterDateFrom] = useState('');
  const [filterDateTo, setFilterDateTo] = useState('');
  const { data: activities = [], isLoading: activitiesLoading } = trpc.activities.list.useQuery();
  
  const filteredActivities = useMemo(() => {
    return activities.filter((activity) => {
      // Type filter
      if (filterType !== 'all' && activity.type !== filterType) {
        return false;
      }

      // Date range filter
      if (filterDateFrom) {
        const activityDate = new Date(activity.date);
        const fromDate = new Date(filterDateFrom);
        if (activityDate < fromDate) {
          return false;
        }
      }

      if (filterDateTo) {
        const activityDate = new Date(activity.date);
        const toDate = new Date(filterDateTo);
        toDate.setHours(23, 59, 59, 999);
        if (activityDate > toDate) {
          return false;
        }
      }

      return true;
    });
  }, [activities, filterType, filterDateFrom, filterDateTo]);

  // Calculate stats from filtered activities
  const stats = useMemo(() => {
    const totalActivities = filteredActivities.length;
    const totalBeneficiaries = filteredActivities.reduce((sum, a) => sum + (a.beneficiaries || 0), 0);
    const totalAmount = filteredActivities.reduce((sum, a) => sum + (a.amount || 0), 0);
    
    const byType: Record<string, { count: number; beneficiaries: number; amount: number }> = {};
    filteredActivities.forEach((activity) => {
      if (!byType[activity.type]) {
        byType[activity.type] = { count: 0, beneficiaries: 0, amount: 0 };
      }
      byType[activity.type].count++;
      byType[activity.type].beneficiaries += activity.beneficiaries || 0;
      byType[activity.type].amount += activity.amount || 0;
    });

    return {
      totalActivities,
      totalBeneficiaries,
      totalAmount,
      byType,
    };
  }, [filteredActivities]);

  const isLoading = activitiesLoading;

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

  const formatAmount = (amount: number) => {
    return formatNumberEnglish(Math.round((amount / 100) * 100) / 100);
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

        {/* Filters Card */}
        <Card className="mb-8 bg-indigo-50 border-indigo-200">
          <CardHeader className="text-right">
            <CardTitle>الفلاتر</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Filter by type */}
              <div>
                <Label className="text-right block mb-2">نوع النشاط</Label>
                <Select value={filterType} onValueChange={setFilterType}>
                  <SelectTrigger className="text-right">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">الكل</SelectItem>
                    {Object.entries(activityTypeLabels).map(([value, { label, icon }]) => (
                      <SelectItem key={value} value={value}>
                        {icon} {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Filter from date */}
              <div>
                <Label className="text-right block mb-2">من التاريخ</Label>
                <div className="flex items-center gap-2 border rounded-md px-3 py-2 bg-white">
                  <Calendar className="w-4 h-4 text-indigo-600 flex-shrink-0" />
                  <Input
                    type="date"
                    value={filterDateFrom}
                    onChange={(e) => setFilterDateFrom(e.target.value)}
                    className="border-0 p-0 focus:ring-0 text-right"
                  />
                  {filterDateFrom && (
                    <span className="text-sm text-gray-600 flex-shrink-0">
                      {formatDateEnglishNumeric(filterDateFrom)}
                    </span>
                  )}
                </div>
              </div>

              {/* Filter to date */}
              <div>
                <Label className="text-right block mb-2">إلى التاريخ</Label>
                <div className="flex items-center gap-2 border rounded-md px-3 py-2 bg-white">
                  <Calendar className="w-4 h-4 text-indigo-600 flex-shrink-0" />
                  <Input
                    type="date"
                    value={filterDateTo}
                    onChange={(e) => setFilterDateTo(e.target.value)}
                    className="border-0 p-0 focus:ring-0 text-right"
                  />
                  {filterDateTo && (
                    <span className="text-sm text-gray-600 flex-shrink-0">
                      {formatDateEnglishNumeric(filterDateTo)}
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="mt-4 text-right text-sm text-gray-600">
              عدد النشاطات المعروضة: <span className="font-semibold text-indigo-600">{filteredActivities.length}</span>
            </div>
          </CardContent>
        </Card>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="shadow-lg">
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-gray-600 text-sm mb-2">إجمالي النشاطات</p>
                <p className="text-4xl font-bold text-indigo-600">{formatNumberEnglish(stats.totalActivities)}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-gray-600 text-sm mb-2">إجمالي المستفيدين</p>
                <p className="text-4xl font-bold text-green-600">{formatNumberEnglish(stats.totalBeneficiaries)}</p>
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
                        <p className="text-2xl font-bold">{formatNumberEnglish(data.count)}</p>
                      </div>
                      <div className="text-right md:text-left">
                        <p className="text-sm opacity-75">عدد المستفيدين</p>
                        <p className="text-2xl font-bold">{formatNumberEnglish(data.beneficiaries)}</p>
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
