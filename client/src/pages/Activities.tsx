import { useState, useMemo } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { trpc } from '@/lib/trpc';
import { Loader2, Plus, Trash2 } from 'lucide-react';

const activityTypeLabels: Record<string, { label: string; icon: string }> = {
  food: { label: 'طعام', icon: '🍲' },
  water: { label: 'مياه', icon: '💧' },
  medical: { label: 'نقطة طبية', icon: '⚕️' },
  education: { label: 'مدرسة', icon: '📚' },
};

export default function Activities() {
  const [, navigate] = useLocation();
  const [searchText, setSearchText] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterMonth, setFilterMonth] = useState('');

  const { data: activities = [], isLoading } = trpc.activities.list.useQuery();

  const filteredActivities = useMemo(() => {
    return activities.filter((activity) => {
      // Search filter
      if (searchText && !activity.location.includes(searchText)) {
        return false;
      }

      // Type filter
      if (filterType !== 'all' && activity.type !== filterType) {
        return false;
      }

      // Month filter
      if (filterMonth) {
        const activityDate = new Date(activity.date);
        const [year, month] = filterMonth.split('-');
        if (activityDate.getFullYear() !== parseInt(year) || activityDate.getMonth() + 1 !== parseInt(month)) {
          return false;
        }
      }

      return true;
    });
  }, [activities, searchText, filterType, filterMonth]);

  const formatDate = (date: Date | string) => {
    const d = new Date(date);
    return d.toLocaleDateString('ar-SA', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  const formatAmount = (amount: number) => {
    return (amount / 100).toLocaleString('ar-SA', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-indigo-600 mx-auto mb-4" />
          <p className="text-gray-600">جاري تحميل النشاطات...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <Button
            onClick={() => navigate('/activities/new')}
            className="bg-indigo-600 hover:bg-indigo-700 gap-2"
          >
            <Plus className="w-4 h-4" />
            نشاط جديد
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 text-right">النشاطات</h1>
            <p className="text-gray-600 mt-2 text-right">إدارة وعرض جميع النشاطات</p>
          </div>
        </div>

        {/* Filters */}
        <Card className="shadow-lg mb-6">
          <CardHeader className="text-right">
            <CardTitle>البحث والفلترة</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                placeholder="ابحث حسب الموقع..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                className="text-right"
              />
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger>
                  <SelectValue placeholder="اختر النوع" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">جميع الأنواع</SelectItem>
                  <SelectItem value="food">طعام</SelectItem>
                  <SelectItem value="water">مياه</SelectItem>
                  <SelectItem value="medical">نقطة طبية</SelectItem>
                  <SelectItem value="education">مدرسة</SelectItem>
                </SelectContent>
              </Select>
              <Input
                type="month"
                value={filterMonth}
                onChange={(e) => setFilterMonth(e.target.value)}
                className="text-right"
              />
            </div>
          </CardContent>
        </Card>

        {/* Activities List */}
        {filteredActivities.length === 0 ? (
          <Card className="shadow-lg">
            <CardContent className="py-12 text-center">
              <p className="text-gray-600 mb-4">لا توجد نشاطات</p>
              <Button
                onClick={() => navigate('/activities/new')}
                className="bg-indigo-600 hover:bg-indigo-700"
              >
                أضف نشاطاً جديداً
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredActivities.map((activity) => {
              const typeInfo = activityTypeLabels[activity.type] || { label: activity.type, icon: '📌' };
              return (
                <Card key={activity.id} className="shadow-lg hover:shadow-xl transition">
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
                      <div className="text-right md:text-left">
                        <p className="text-sm text-gray-600">النوع</p>
                        <p className="font-bold text-lg">
                          {typeInfo.icon} {typeInfo.label}
                        </p>
                      </div>
                      <div className="text-right md:text-left">
                        <p className="text-sm text-gray-600">الموقع</p>
                        <p className="font-bold">{activity.location}</p>
                      </div>
                      <div className="text-right md:text-left">
                        <p className="text-sm text-gray-600">المستفيدون</p>
                        <p className="font-bold text-lg text-green-600">{activity.beneficiaries}</p>
                      </div>
                      <div className="text-right md:text-left">
                        <p className="text-sm text-gray-600">القيمة</p>
                        <p className="font-bold text-lg text-blue-600">
                          {formatAmount(activity.amount)} {activity.currency}
                        </p>
                      </div>
                      <div className="text-right md:text-left">
                        <p className="text-sm text-gray-600">التاريخ</p>
                        <p className="font-bold">{formatDate(activity.date)}</p>
                      </div>
                    </div>
                    {activity.description && (
                      <div className="mt-4 pt-4 border-t">
                        <p className="text-sm text-gray-600 text-right">الملاحظات:</p>
                        <p className="text-gray-700 text-right">{activity.description}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
