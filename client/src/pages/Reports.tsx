import { useState, useMemo } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { trpc } from '@/lib/trpc';
import { Loader2, Download } from 'lucide-react';

const activityTypeLabels: Record<string, { label: string; icon: string }> = {
  food: { label: 'طعام', icon: '🍲' },
  water: { label: 'مياه', icon: '💧' },
  medical: { label: 'نقطة طبية', icon: '⚕️' },
  education: { label: 'مدرسة', icon: '📚' },
};

export default function Reports() {
  const [, navigate] = useLocation();
  const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().slice(0, 7));

  const { data: activities = [], isLoading } = trpc.activities.list.useQuery();

  const monthlyReport = useMemo(() => {
    const [year, month] = selectedMonth.split('-');
    const monthDate = new Date(parseInt(year), parseInt(month) - 1);

    const monthActivities = activities.filter((activity) => {
      const activityDate = new Date(activity.date);
      return (
        activityDate.getFullYear() === parseInt(year) &&
        activityDate.getMonth() + 1 === parseInt(month)
      );
    });

    const report = {
      month: monthDate.toLocaleDateString('ar-SA', { year: 'numeric', month: 'long' }),
      totalActivities: monthActivities.length,
      totalBeneficiaries: monthActivities.reduce((sum, a) => sum + a.beneficiaries, 0),
      totalAmount: monthActivities.reduce((sum, a) => sum + a.amount, 0),
      byType: {
        food: {
          count: 0,
          beneficiaries: 0,
          amount: 0,
          location: [] as string[],
        },
        water: {
          count: 0,
          beneficiaries: 0,
          amount: 0,
          location: [] as string[],
        },
        medical: {
          count: 0,
          beneficiaries: 0,
          amount: 0,
          location: [] as string[],
        },
        education: {
          count: 0,
          beneficiaries: 0,
          amount: 0,
          location: [] as string[],
        },
      },
    };

    monthActivities.forEach((activity) => {
      const type = activity.type as 'food' | 'water' | 'medical' | 'education';
      report.byType[type].count += 1;
      report.byType[type].beneficiaries += activity.beneficiaries;
      report.byType[type].amount += activity.amount;
      if (!report.byType[type].location.includes(activity.location)) {
        report.byType[type].location.push(activity.location);
      }
    });

    return report;
  }, [activities, selectedMonth]);

  const formatAmount = (amount: number) => {
    return (amount / 100).toLocaleString('ar-SA', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  const generateMonthOptions = () => {
    const options = [];
    for (let i = 0; i < 12; i++) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      const value = date.toISOString().slice(0, 7);
      const label = date.toLocaleDateString('ar-SA', { year: 'numeric', month: 'long' });
      options.push({ value, label });
    }
    return options;
  };

  const handleExportPDF = () => {
    // TODO: Implement PDF export
    alert('سيتم تطبيق تصدير PDF قريباً');
  };

  const handleExportExcel = () => {
    // TODO: Implement Excel export
    alert('سيتم تطبيق تصدير Excel قريباً');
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
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <button
            onClick={() => navigate('/')}
            className="text-indigo-600 hover:text-indigo-700 mb-4 flex items-center gap-2"
          >
            ← العودة
          </button>
          <h1 className="text-3xl font-bold text-gray-900 text-right">التقارير الشهرية</h1>
          <p className="text-gray-600 mt-2 text-right">ملخص شامل للمبادرات والنشاطات الشهرية</p>
        </div>

        {/* Month Selector */}
        <Card className="shadow-lg mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4 items-end justify-between">
              <div className="w-full md:w-64">
                <label className="text-right block mb-2 font-semibold">اختر الشهر</label>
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
              <div className="flex gap-2 w-full md:w-auto">
                <Button
                  onClick={handleExportExcel}
                  variant="outline"
                  className="gap-2 flex-1 md:flex-none"
                >
                  <Download className="w-4 h-4" />
                  Excel
                </Button>
                <Button
                  onClick={handleExportPDF}
                  className="bg-indigo-600 hover:bg-indigo-700 gap-2 flex-1 md:flex-none"
                >
                  <Download className="w-4 h-4" />
                  PDF
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Report Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="shadow-lg">
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-gray-600 text-sm mb-2">إجمالي النشاطات</p>
                <p className="text-4xl font-bold text-indigo-600">{monthlyReport.totalActivities}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-gray-600 text-sm mb-2">إجمالي المستفيدين</p>
                <p className="text-4xl font-bold text-green-600">
                  {monthlyReport.totalBeneficiaries.toLocaleString('ar-SA')}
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
        </div>

        {/* Detailed Report */}
        <Card className="shadow-lg">
          <CardHeader className="text-right">
            <CardTitle>تقرير تفصيلي - {monthlyReport.month}</CardTitle>
            <CardDescription>جميع المبادرات والنشاطات حسب النوع</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {Object.entries(monthlyReport.byType).map(([type, data]) => {
                const typeInfo = activityTypeLabels[type];
                if (data.count === 0) return null;

                return (
                  <div key={type} className="border-r-4 border-indigo-600 pr-4">
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-3xl">{typeInfo.icon}</span>
                      <h3 className="text-xl font-bold text-gray-900">{typeInfo.label}</h3>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <p className="text-gray-600 text-sm">عدد النشاطات</p>
                        <p className="text-2xl font-bold text-blue-600">{data.count}</p>
                      </div>
                      <div className="bg-green-50 p-4 rounded-lg">
                        <p className="text-gray-600 text-sm">المستفيدون</p>
                        <p className="text-2xl font-bold text-green-600">
                          {data.beneficiaries.toLocaleString('ar-SA')}
                        </p>
                      </div>
                      <div className="bg-purple-50 p-4 rounded-lg">
                        <p className="text-gray-600 text-sm">إجمالي القيمة</p>
                        <p className="text-2xl font-bold text-purple-600">${formatAmount(data.amount)}</p>
                      </div>
                      <div className="bg-orange-50 p-4 rounded-lg">
                        <p className="text-gray-600 text-sm">متوسط القيمة</p>
                        <p className="text-2xl font-bold text-orange-600">
                          ${formatAmount(data.amount / data.count)}
                        </p>
                      </div>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-gray-700 font-semibold mb-2 text-right">الأماكن:</p>
                      <div className="flex flex-wrap gap-2 justify-end">
                        {data.location.map((loc, idx) => (
                          <span key={idx} className="bg-white px-3 py-1 rounded-full border border-gray-300">
                            {loc}
                          </span>
                        ))}
                      </div>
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
