import { useState, useMemo } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { trpc } from '@/lib/trpc';
import { Loader2, Download, BarChart3, Calendar } from 'lucide-react';
import { formatDateEnglishNumeric, formatNumberEnglish } from '@/lib/dateFormatter';
import { BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { exportToExcel, exportToPDF } from '@/lib/export';
import { toast } from 'sonner';
import { useLanguage } from '@/hooks/useLanguage';

const activityTypeLabels: Record<string, { label: string; icon: string; color: string }> = {
  food: { label: 'طعام', icon: '🍲', color: '#FF6B6B' },
  water: { label: 'مياه', icon: '💧', color: '#4ECDC4' },
  medical: { label: 'نقطة طبية', icon: '⚕️', color: '#45B7D1' },
  education: { label: 'مدرسة', icon: '📚', color: '#FFA07A' },
  foodPackages: { label: 'طرود غذائية', icon: '📦', color: '#98D8C8' },
  healthPackages: { label: 'طرود صحية', icon: '💊', color: '#F7DC6F' },
  other: { label: 'أخرى', icon: '📌', color: '#BB8FCE' },
};

export default function Reports() {
  const [, navigate] = useLocation();
  const { t, language } = useLanguage();
  const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().slice(0, 7));
  const [selectedType, setSelectedType] = useState<string>('all');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  const { data: activities = [], isLoading } = trpc.activities.list.useQuery();

  const filteredReport = useMemo(() => {
    let filtered = activities;

    // Filter by month
    const [year, month] = selectedMonth.split('-');
    filtered = filtered.filter((activity) => {
      const activityDate = new Date(activity.date);
      return (
        activityDate.getFullYear() === parseInt(year) &&
        activityDate.getMonth() + 1 === parseInt(month)
      );
    });

    // Filter by type
    if (selectedType !== 'all') {
      filtered = filtered.filter((activity) => activity.type === selectedType);
    }

    // Filter by date range
    if (fromDate) {
      filtered = filtered.filter((activity) => new Date(activity.date) >= new Date(fromDate));
    }
    if (toDate) {
      filtered = filtered.filter((activity) => new Date(activity.date) <= new Date(toDate));
    }

    return filtered;
  }, [activities, selectedMonth, selectedType, fromDate, toDate]);

  const monthlyReport = useMemo(() => {
    const [year, month] = selectedMonth.split('-');
    const monthDate = new Date(parseInt(year), parseInt(month) - 1);

    const report = {
      month: monthDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long' }),
      totalActivities: filteredReport.length,
      totalBeneficiaries: filteredReport.reduce((sum, a) => sum + a.beneficiaries, 0),
      totalAmount: filteredReport.reduce((sum, a) => sum + a.amount, 0),
      byType: {} as Record<string, any>,
    };

    // Initialize all types
    Object.keys(activityTypeLabels).forEach((type) => {
      report.byType[type] = {
        count: 0,
        beneficiaries: 0,
        amount: 0,
        location: [] as string[],
      };
    });

    filteredReport.forEach((activity) => {
      const type = activity.type;
      if (!report.byType[type]) {
        report.byType[type] = {
          count: 0,
          beneficiaries: 0,
          amount: 0,
          location: [] as string[],
        };
      }
      report.byType[type].count += 1;
      report.byType[type].beneficiaries += activity.beneficiaries;
      report.byType[type].amount += activity.amount;
      if (!report.byType[type].location.includes(activity.location)) {
        report.byType[type].location.push(activity.location);
      }
    });

    return report;
  }, [filteredReport, selectedMonth]);

  const chartData = useMemo(() => {
    return Object.entries(monthlyReport.byType)
      .filter(([_, data]) => data.count > 0)
      .map(([type, data]) => ({
        name: activityTypeLabels[type]?.label || type,
        count: data.count,
        beneficiaries: data.beneficiaries,
        amount: data.amount,
        color: activityTypeLabels[type]?.color || '#999',
      }));
  }, [monthlyReport]);

  const formatAmount = (amount: number) => {
    return formatNumberEnglish(Math.round((amount / 100) * 100) / 100);
  };

  const generateMonthOptions = () => {
    const options = [];
    for (let i = 0; i < 12; i++) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      const value = date.toISOString().slice(0, 7);
      const label = `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`; // DD/MM/YYYY format
      options.push({ value, label });
    }
    return options;
  };

  const handleExportPDF = async () => {
    try {
      const data = filteredReport.map((activity) => ({
        'نوع النشاط': activityTypeLabels[activity.type]?.label || activity.type,
        'التاريخ': formatDateEnglishNumeric(activity.date),
        'الموقع': activity.location,
        'عدد المستفيدين': activity.beneficiaries,
        'القيمة': formatAmount(activity.amount),
      }));

      await exportToPDF(data, `تقرير_${monthlyReport.month}`);
      toast.success('تم تصدير التقرير بصيغة PDF بنجاح');
    } catch (error) {
      toast.error('فشل تصدير التقرير');
    }
  };

  const handleExportExcel = async () => {
    try {
      const data = filteredReport.map((activity) => ({
        'نوع النشاط': activityTypeLabels[activity.type]?.label || activity.type,
        'التاريخ': formatDateEnglishNumeric(activity.date),
        'الموقع': activity.location,
        'عدد المستفيدين': activity.beneficiaries,
        'القيمة': formatAmount(activity.amount),
      }));

      await exportToExcel(data, `تقرير_${monthlyReport.month}`);
      toast.success('تم تصدير التقرير بصيغة Excel بنجاح');
    } catch (error) {
      toast.error('فشل تصدير التقرير');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-indigo-600 mx-auto mb-4" />
          <p className="text-gray-600">جاري تحميل التقارير...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <Button
            variant="outline"
            onClick={() => navigate('/')}
            className="gap-2 mb-4"
          >
            ← العودة للرئيسية
          </Button>
          <h1 className="text-3xl font-bold text-gray-900 text-right">التقارير الشهرية</h1>
          <p className="text-gray-600 mt-2 text-right">ملخص شامل للمبادرات والنشاطات مع رسوم بيانية توضيحية</p>
        </div>

        {/* Filters */}
        <Card className="shadow-lg mb-6">
          <CardHeader>
            <CardTitle className="text-right">الفلاتر</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="text-right block mb-2 font-semibold text-sm">الشهر</label>
                <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {generateMonthOptions().map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-right block mb-2 font-semibold text-sm">نوع النشاط</label>
                <Select value={selectedType} onValueChange={setSelectedType}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">الكل</SelectItem>
                    {Object.entries(activityTypeLabels).map(([type, { label }]) => (
                      <SelectItem key={type} value={type}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-right block mb-2 font-semibold text-sm">من التاريخ</label>
                <div className="flex items-center gap-2 border rounded-md px-3 py-2 bg-white">
                  <Calendar className="w-4 h-4 text-indigo-600 flex-shrink-0" />
                  <Input
                    type="date"
                    value={fromDate}
                    onChange={(e) => setFromDate(e.target.value)}
                    className="border-0 p-0 focus:ring-0 text-right ltr-input"
                    lang="en"
                  />
                  {fromDate && (
                    <span className="text-sm text-gray-600 flex-shrink-0">
                      {formatDateEnglishNumeric(fromDate)}
                    </span>
                  )}
                </div>
              </div>

              <div>
                <label className="text-right block mb-2 font-semibold text-sm">إلى التاريخ</label>
                <div className="flex items-center gap-2 border rounded-md px-3 py-2 bg-white">
                  <Calendar className="w-4 h-4 text-indigo-600 flex-shrink-0" />
                  <Input
                    type="date"
                    value={toDate}
                    onChange={(e) => setToDate(e.target.value)}
                    className="border-0 p-0 focus:ring-0 text-right ltr-input"
                    lang="en"
                  />
                  {toDate && (
                    <span className="text-sm text-gray-600 flex-shrink-0">
                      {formatDateEnglishNumeric(toDate)}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex gap-2 mt-4 justify-end">
              <Button
                onClick={handleExportExcel}
                variant="outline"
                className="gap-2"
              >
                <Download className="w-4 h-4" />
                تصدير Excel
              </Button>
              <Button
                onClick={handleExportPDF}
                className="bg-indigo-600 hover:bg-indigo-700 gap-2"
              >
                <Download className="w-4 h-4" />
                تصدير PDF
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Report Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="shadow-lg">
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-gray-600 text-sm mb-2">إجمالي النشاطات</p>
                <p className="text-4xl font-bold text-indigo-600">{formatNumberEnglish(monthlyReport.totalActivities)}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-gray-600 text-sm mb-2">إجمالي المستفيدين</p>
                <p className="text-4xl font-bold text-green-600">
                  {formatNumberEnglish(monthlyReport.totalBeneficiaries)}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-gray-600 text-sm mb-2">إجمالي القيمة</p>
                <p className="text-4xl font-bold text-blue-600">${formatAmount(monthlyReport.totalAmount)}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-gray-600 text-sm mb-2">النشاطات المعروضة</p>
                <p className="text-4xl font-bold text-purple-600">{formatNumberEnglish(filteredReport.length)}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        {chartData.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Bar Chart - Count */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-right flex items-center justify-end gap-2">
                  <BarChart3 className="w-5 h-5" />
                  عدد النشاطات حسب النوع
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Pie Chart - Distribution */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-right">توزيع النشاطات</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, count }) => `${name}: ${count}`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="count"
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Bar Chart - Beneficiaries */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-right">عدد المستفيدين حسب النوع</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="beneficiaries" fill="#82ca9d" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Bar Chart - Amount */}
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-right">القيمة الإجمالية حسب النوع</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="amount" fill="#ffc658" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Detailed Report */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-right">التفاصيل حسب النوع</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(monthlyReport.byType)
                .filter(([_, data]) => data.count > 0)
                .map(([type, data]) => (
                  <Card key={type} className="bg-gradient-to-br from-blue-50 to-indigo-50">
                    <CardContent className="p-4">
                      <div className="text-right">
                        <p className="text-2xl mb-2">{activityTypeLabels[type]?.icon}</p>
                        <p className="font-bold text-lg mb-2">{activityTypeLabels[type]?.label}</p>
                        <div className="space-y-1 text-sm">
                          <p>
                            <span className="text-gray-600">النشاطات:</span>
                            <span className="font-semibold ml-2">{data.count}</span>
                          </p>
                          <p>
                            <span className="text-gray-600">المستفيدون:</span>
                            <span className="font-semibold ml-2">{formatNumberEnglish(data.beneficiaries)}</span>
                          </p>
                          <p>
                            <span className="text-gray-600">القيمة:</span>
                            <span className="font-semibold ml-2">${formatAmount(data.amount)}</span>
                          </p>
                          <p>
                            <span className="text-gray-600">الأماكن:</span>
                            <span className="font-semibold ml-2">{data.location.length}</span>
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
