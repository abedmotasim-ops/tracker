import { useState, useMemo, useEffect } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { trpc } from '@/lib/trpc';
import { Loader2, Plus, Trash2, Download, FileText, Edit2, Clock, User, Calendar } from 'lucide-react';
import { exportToExcel, exportToPDF } from '@/lib/export';
import { toast } from 'sonner';
import { useLanguage } from '@/hooks/useLanguage';
import { formatDateEnglishNumeric, getTextAlign } from '@/lib/dateFormatter';

export default function Activities() {
  const [, navigate] = useLocation();
  const { t, language } = useLanguage();
  const [searchText, setSearchText] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterDateFrom, setFilterDateFrom] = useState('');
  const [filterDateTo, setFilterDateTo] = useState('');
  const [exportDateFrom, setExportDateFrom] = useState('');
  const [exportDateTo, setExportDateTo] = useState('');
  const [exportType, setExportType] = useState('all');

  const { data: activities = [], isLoading } = trpc.activities.list.useQuery();
  const { data: users = [] } = trpc.auth.me.useQuery();

  const activityTypeLabels: Record<string, { label: string; icon: string }> = {
    food: { label: t('food'), icon: '🍲' },
    water: { label: t('water'), icon: '💧' },
    medical: { label: t('medical'), icon: '⚕️' },
    education: { label: t('education'), icon: '📚' },
    foodPackages: { label: t('foodPackages'), icon: '📦' },
    healthPackages: { label: t('healthPackages'), icon: '🏥' },
    other: { label: t('other'), icon: '📌' },
  };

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

  const formatAmount = (amount: number) => {
    return (amount / 100).toLocaleString(language === 'ar' ? 'ar-SA' : language === 'en' ? 'en-US' : 'de-DE', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  const getExportData = () => {
    return filteredActivities.filter((activity) => {
      if (exportType !== 'all' && activity.type !== exportType) {
        return false;
      }

      if (exportDateFrom) {
        const activityDate = new Date(activity.date);
        const fromDate = new Date(exportDateFrom);
        if (activityDate < fromDate) {
          return false;
        }
      }

      if (exportDateTo) {
        const activityDate = new Date(activity.date);
        const toDate = new Date(exportDateTo);
        toDate.setHours(23, 59, 59, 999);
        if (activityDate > toDate) {
          return false;
        }
      }

      return true;
    });
  };

  const handleExportExcel = async () => {
    try {
      const data = getExportData().map((activity) => ({
        [t('activityType')]: activityTypeLabels[activity.type]?.label || activity.type,
        [t('date')]: formatDateEnglishNumeric(activity.date),
        [t('location')]: activity.location,
        [t('beneficiaries')]: activity.beneficiaries,
        [t('amount')]: formatAmount(activity.amount),
      }));

      await exportToExcel(data, `${t('activities')}_${new Date().toISOString().split('T')[0]}`);
      toast.success(t('success'));
    } catch (error) {
      toast.error(t('error'));
    }
  };

  const handleExportPDF = async () => {
    try {
      const data = getExportData().map((activity) => ({
        [t('activityType')]: activityTypeLabels[activity.type]?.label || activity.type,
        [t('date')]: formatDateEnglishNumeric(activity.date),
        [t('location')]: activity.location,
        [t('beneficiaries')]: activity.beneficiaries,
        [t('amount')]: formatAmount(activity.amount),
      }));

      await exportToPDF(data, `${t('activities')}_${new Date().toISOString().split('T')[0]}`);
      toast.success(t('success'));
    } catch (error) {
      toast.error(t('error'));
    }
  };

  const deleteActivityMutation = trpc.activities.delete.useMutation({
    onSuccess: () => {
      toast.success(t('success'));
    },
    onError: () => {
      toast.error(t('error'));
    },
  });

  const handleDelete = (id: number) => {
    if (confirm(t('deleteConfirm'))) {
      deleteActivityMutation.mutate({ id });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-indigo-600 mx-auto mb-4" />
          <p className="text-gray-600">{t('loading')}</p>
        </div>
      </div>
    );
  }

  const textAlign = getTextAlign(language);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8" style={{ textAlign }}>
          <Button
            variant="outline"
            onClick={() => navigate('/')}
            className="gap-2 mb-4"
          >
            {language === 'ar' ? '← العودة للرئيسية' : language === 'en' ? '← Back to Home' : '← Zurück zur Startseite'}
          </Button>
          <h1 className="text-3xl font-bold text-gray-900">{t('activities')}</h1>
          <p className="text-gray-600 mt-2">{t('recentActivities')}</p>
        </div>

        {/* Filters */}
        <Card className="shadow-lg mb-6">
          <CardHeader>
            <CardTitle style={{ textAlign }}>{t('filters')}</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <Label style={{ textAlign }}>{t('search')}</Label>
                <Input
                  type="text"
                  placeholder={t('location')}
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  style={{ textAlign }}
                />
              </div>

              <div>
                <Label style={{ textAlign }}>{t('filterByType')}</Label>
                <Select value={filterType} onValueChange={setFilterType}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{t('all')}</SelectItem>
                    {Object.entries(activityTypeLabels).map(([type, { label }]) => (
                      <SelectItem key={type} value={type}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label style={{ textAlign }}>{t('fromDate')}</Label>
                <div className="flex items-center gap-2 border rounded-md px-3 py-2 bg-white">
                  <Calendar className="w-4 h-4 text-indigo-600 flex-shrink-0" />
                  <Input
                    type="date"
                    value={filterDateFrom}
                    onChange={(e) => setFilterDateFrom(e.target.value)}
                    style={{ textAlign }}
                    className="border-0 p-0 focus:ring-0"
                  />
                  {filterDateFrom && (
                    <span className="text-sm text-gray-600 flex-shrink-0">
                      {formatDateEnglishNumeric(filterDateFrom)}
                    </span>
                  )}
                </div>
              </div>

              <div>
                <Label style={{ textAlign }}>{t('toDate')}</Label>
                <div className="flex items-center gap-2 border rounded-md px-3 py-2 bg-white">
                  <Calendar className="w-4 h-4 text-indigo-600 flex-shrink-0" />
                  <Input
                    type="date"
                    value={filterDateTo}
                    onChange={(e) => setFilterDateTo(e.target.value)}
                    style={{ textAlign }}
                    className="border-0 p-0 focus:ring-0"
                  />
                  {filterDateTo && (
                    <span className="text-sm text-gray-600 flex-shrink-0">
                      {formatDateEnglishNumeric(filterDateTo)}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-4 border-t pt-4">
              <p className="font-semibold mb-3" style={{ textAlign }}>{t('export')}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                <div>
                  <Label style={{ textAlign }}>{t('filterByType')}</Label>
                  <Select value={exportType} onValueChange={setExportType}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">{t('all')}</SelectItem>
                      <SelectItem value="food">{t('food')}</SelectItem>
                      <SelectItem value="water">{t('water')}</SelectItem>
                      <SelectItem value="medical">{t('medical')}</SelectItem>
                      <SelectItem value="education">{t('education')}</SelectItem>
                      <SelectItem value="food_packages">{t('foodPackages')}</SelectItem>
                      <SelectItem value="health_packages">{t('healthPackages')}</SelectItem>
                      <SelectItem value="other">{t('other')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label style={{ textAlign }}>{t('fromDate')}</Label>
                  <div className="flex items-center gap-2 border rounded-md px-3 py-2 bg-white">
                    <Calendar className="w-4 h-4 text-indigo-600 flex-shrink-0" />
                    <Input
                      type="date"
                      value={exportDateFrom}
                      onChange={(e) => setExportDateFrom(e.target.value)}
                      style={{ textAlign }}
                      className="border-0 p-0 focus:ring-0"
                    />
                    {exportDateFrom && (
                      <span className="text-sm text-gray-600 flex-shrink-0">
                        {formatDateEnglishNumeric(exportDateFrom)}
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <Label style={{ textAlign }}>{t('toDate')}</Label>
                  <div className="flex items-center gap-2 border rounded-md px-3 py-2 bg-white">
                    <Calendar className="w-4 h-4 text-indigo-600 flex-shrink-0" />
                    <Input
                      type="date"
                      value={exportDateTo}
                      onChange={(e) => setExportDateTo(e.target.value)}
                      style={{ textAlign }}
                      className="border-0 p-0 focus:ring-0"
                    />
                    {exportDateTo && (
                      <span className="text-sm text-gray-600 flex-shrink-0">
                        {formatDateEnglishNumeric(exportDateTo)}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex gap-2 items-end">
                  <Button
                    onClick={handleExportExcel}
                    variant="outline"
                    className="gap-2 flex-1"
                  >
                    <Download className="w-4 h-4" />
                    Excel
                  </Button>
                </div>

                <div className="flex gap-2 items-end">
                  <Button
                    onClick={handleExportPDF}
                    className="bg-indigo-600 hover:bg-indigo-700 gap-2 flex-1"
                  >
                    <Download className="w-4 h-4" />
                    PDF
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Activities List */}
        <div className="space-y-4">
          {filteredActivities.length === 0 ? (
            <Card className="shadow-lg">
              <CardContent className="p-6 text-center">
                <p className="text-gray-600">{t('noData')}</p>
              </CardContent>
            </Card>
          ) : (
            filteredActivities.map((activity) => (
              <Card key={activity.id} className="shadow-lg hover:shadow-xl transition">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1" style={{ textAlign }}>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-2xl">{activityTypeLabels[activity.type]?.icon}</span>
                        <h3 className="text-lg font-semibold">{activityTypeLabels[activity.type]?.label}</h3>
                      </div>
                      <div className="space-y-1 text-sm text-gray-600">
                        <div className="flex items-center gap-3 flex-wrap">
                          <p>
                            <span className="font-semibold">{t('date')}:</span> {formatDateEnglishNumeric(activity.date)}
                          </p>
                          {activity.startTime && (
                            <div className="flex items-center gap-1 bg-blue-50 px-2 py-1 rounded">
                              <Clock className="w-4 h-4 text-blue-600" />
                              <span className="font-semibold text-blue-600">{activity.startTime}</span>
                            </div>
                          )}
                        </div>
                        <p>
                          <span className="font-semibold">{t('location')}:</span> {activity.location}
                        </p>
                        <p>
                          <span className="font-semibold">{t('beneficiaries')}:</span> {activity.beneficiaries.toLocaleString(language === 'ar' ? 'ar-SA' : language === 'en' ? 'en-US' : 'de-DE')}
                        </p>
                        <p>
                          <span className="font-semibold">{t('amount')}:</span> ${formatAmount(activity.amount)}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 items-start md:items-end">
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => navigate(`/edit-activity/${activity.id}`)}
                          className="gap-2"
                        >
                          <Edit2 className="w-4 h-4" />
                          {t('edit')}
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleDelete(activity.id)}
                          className="gap-2"
                        >
                          <Trash2 className="w-4 h-4" />
                          {t('delete')}
                        </Button>
                      </div>

                    </div>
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
