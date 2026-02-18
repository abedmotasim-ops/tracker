import { useState, useMemo } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { trpc } from '@/lib/trpc';
import { Loader2, Plus, Trash2, Download, FileText, Edit2 } from 'lucide-react';
import { exportToExcel, exportToPDF } from '@/lib/export';
import { toast } from 'sonner';

const activityTypeLabels: Record<string, { label: string; icon: string }> = {
  food: { label: 'طعام', icon: '🍲' },
  water: { label: 'مياه', icon: '💧' },
  medical: { label: 'نقطة طبية', icon: '⚕️' },
  education: { label: 'مدرسة', icon: '📚' },
  food_packages: { label: 'طرود غذائية', icon: '📦' },
  health_packages: { label: 'طرود صحية', icon: '🏥' },
  other: { label: 'أخرى', icon: '📌' },
};

export default function Activities() {
  const [, navigate] = useLocation();
  const [searchText, setSearchText] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterDateFrom, setFilterDateFrom] = useState('');
  const [filterDateTo, setFilterDateTo] = useState('');
  const [exportDateFrom, setExportDateFrom] = useState('');
  const [exportDateTo, setExportDateTo] = useState('');

  const { data: activities = [], isLoading } = trpc.activities.list.useQuery();

  const filteredActivities = useMemo(() => {
    return activities.filter((activity) => {
      // Search filter
      if (searchText && !activity.location.toLowerCase().includes(searchText.toLowerCase())) {
        return false;
      }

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
  }, [activities, searchText, filterType, filterDateFrom, filterDateTo]);

  const formatDate = (date: Date | string) => {
    const d = new Date(date);
    return d.toLocaleDateString('ar-SA', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  const formatAmount = (amount: number) => {
    return (amount / 100).toLocaleString('ar-SA', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  const getExportData = () => {
    return filteredActivities.filter((activity) => {
      if (exportDateFrom) {
        const activityDate = new Date(activity.date);
        const fromDate = new Date(exportDateFrom);
        if (activityDate < fromDate) return false;
      }
      if (exportDateTo) {
        const activityDate = new Date(activity.date);
        const toDate = new Date(exportDateTo);
        toDate.setHours(23, 59, 59, 999);
        if (activityDate > toDate) return false;
      }
      return true;
    });
  };

  const handleExportExcel = () => {
    try {
      const dataToExport = getExportData().map((activity) => ({
        'نوع النشاط': activityTypeLabels[activity.type]?.label || activity.type,
        'التاريخ': formatDate(activity.date),
        'الموقع': activity.location,
        'عدد المستفيدين': activity.beneficiaries,
        'القيمة': `${formatAmount(activity.amount)} ${activity.currency}`,
        'الوصف': activity.description || '-',
      }));

      exportToExcel(dataToExport, 'النشاطات');
      toast.success('تم تصدير البيانات إلى Excel بنجاح');
    } catch (error) {
      toast.error('حدث خطأ أثناء التصدير');
    }
  };

  const handleExportPDF = () => {
    try {
      const dataToExport = getExportData().map((activity) => ({
        'نوع النشاط': activityTypeLabels[activity.type]?.label || activity.type,
        'التاريخ': formatDate(activity.date),
        'الموقع': activity.location,
        'عدد المستفيدين': activity.beneficiaries,
        'القيمة': `${formatAmount(activity.amount)} ${activity.currency}`,
        'الوصف': activity.description || '-',
      }));

      exportToPDF(dataToExport, 'النشاطات');
      toast.success('تم تصدير البيانات إلى PDF بنجاح');
    } catch (error) {
      toast.error('حدث خطأ أثناء التصدير');
    }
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
        <div className="mb-6">
          <Button
            variant="outline"
            onClick={() => navigate('/')}
            className="gap-2"
          >
            ← العودة للرئيسية
          </Button>
        </div>

        {/* Export Options Card */}
        <Card className="mb-8 bg-indigo-50 border-indigo-200">
          <CardHeader className="text-right">
            <CardTitle>خيارات التصدير</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              {/* Export from date */}
              <div>
                <Label className="text-right block mb-2">من التاريخ (للتصدير)</Label>
                <Input
                  type="date"
                  value={exportDateFrom}
                  onChange={(e) => setExportDateFrom(e.target.value)}
                  className="text-right"
                />
              </div>
              {/* Export to date */}
              <div>
                <Label className="text-right block mb-2">إلى التاريخ (للتصدير)</Label>
                <Input
                  type="date"
                  value={exportDateTo}
                  onChange={(e) => setExportDateTo(e.target.value)}
                  className="text-right"
                />
              </div>
              {/* Export buttons */}
              <div className="flex gap-2 items-end">
                <Button
                  onClick={handleExportExcel}
                  variant="outline"
                  className="gap-2 flex-1"
                  disabled={getExportData().length === 0}
                >
                  <Download className="w-4 h-4" />
                  Excel
                </Button>
                <Button
                  onClick={handleExportPDF}
                  variant="outline"
                  className="gap-2 flex-1"
                  disabled={getExportData().length === 0}
                >
                  <FileText className="w-4 h-4" />
                  PDF
                </Button>
              </div>
            </div>
            <p className="text-sm text-gray-600 text-right">عدد النشاطات المراد تصديرها: <span className="font-semibold text-indigo-600">{getExportData().length}</span></p>
          </CardContent>
        </Card>

        <div className="flex justify-between items-center mb-8">
          <div />
          <div className="flex gap-2">
            <Button
              onClick={() => navigate('/add-activity')}
              className="bg-indigo-600 hover:bg-indigo-700 gap-2"
            >
              <Plus className="w-4 h-4" />
              نشاط جديد
            </Button>
          </div>
        </div>

        {/* Filters Card */}
        <Card className="mb-8">
          <CardHeader className="text-right">
            <CardTitle>البحث والفلترة</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Search by location */}
              <div>
                <Label className="text-right block mb-2">البحث حسب الموقع</Label>
                <Input
                  placeholder="ابحث عن موقع..."
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  className="text-right"
                />
              </div>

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
                <Input
                  type="date"
                  value={filterDateFrom}
                  onChange={(e) => setFilterDateFrom(e.target.value)}
                  className="text-right"
                />
              </div>

              {/* Filter to date */}
              <div>
                <Label className="text-right block mb-2">إلى التاريخ</Label>
                <Input
                  type="date"
                  value={filterDateTo}
                  onChange={(e) => setFilterDateTo(e.target.value)}
                  className="text-right"
                />
              </div>
            </div>

            <div className="mt-4 text-right text-sm text-gray-600">
              عدد النشاطات: <span className="font-semibold text-indigo-600">{filteredActivities.length}</span>
            </div>
          </CardContent>
        </Card>

        {/* Activities List */}
        <div className="space-y-4">
          {filteredActivities.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-gray-500 mb-4">لا توجد نشاطات تطابق معايير البحث</p>
                <Button onClick={() => navigate('/add-activity')} className="gap-2">
                  <Plus className="w-4 h-4" />
                  إضافة نشاط جديد
                </Button>
              </CardContent>
            </Card>
          ) : (
            filteredActivities.map((activity) => (
              <Card key={activity.id} className="hover:shadow-md transition">
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1 text-right">
                      <div className="flex items-center gap-2 justify-end mb-2">
                        <span className="text-2xl">{activityTypeLabels[activity.type]?.icon}</span>
                        <h3 className="font-semibold text-lg text-gray-900">
                          {activityTypeLabels[activity.type]?.label || activity.type}
                        </h3>
                      </div>
                      <p className="text-sm text-gray-600">{formatDate(activity.date)}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-blue-600 hover:text-blue-700"
                        onClick={() => navigate(`/edit-activity/${activity.id}`)}
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-red-600 hover:text-red-700"
                        onClick={() => {
                          // TODO: Implement delete functionality
                          toast.success('تم حذف النشاط');
                        }}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="text-right">
                      <p className="text-sm text-gray-600">الموقع</p>
                      <p className="font-semibold text-gray-900">📍 {activity.location}</p>
                    </div>
                    <div className="text-left">
                      <p className="text-sm text-gray-600">عدد المستفيدين</p>
                      <p className="font-semibold text-gray-900">{activity.beneficiaries}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-right">
                      <p className="text-sm text-gray-600">القيمة</p>
                      <p className="font-semibold text-indigo-600">{formatAmount(activity.amount)} {activity.currency}</p>
                    </div>
                    {activity.description && (
                      <div className="text-left">
                        <p className="text-sm text-gray-600">الوصف</p>
                        <p className="text-sm text-gray-700">{activity.description}</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
