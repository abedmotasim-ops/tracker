import { useState } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { trpc } from '@/lib/trpc';
import { Loader2, Plus, Trash2, Edit2, Shield, User } from 'lucide-react';
import { toast } from 'sonner';
import { useLanguage } from '@/hooks/useLanguage';
import { getTextAlign } from '@/lib/dateFormatter';

export default function Members() {
  const [, navigate] = useLocation();
  const { t, language } = useLanguage();
  const [searchText, setSearchText] = useState('');
  const [filterRole, setFilterRole] = useState('all');

  const { data: users = [], isLoading } = trpc.users.list.useQuery();

  const filteredUsers = users.filter((user) => {
    if (searchText && !user.name?.toLowerCase().includes(searchText.toLowerCase())) {
      return false;
    }
    if (filterRole !== 'all' && user.role !== filterRole) {
      return false;
    }
    return true;
  });

  const textAlign = getTextAlign(language);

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
          <h1 className="text-3xl font-bold text-gray-900">{t('members')}</h1>
          <p className="text-gray-600 mt-2">{t('manageTeamMembers')}</p>
        </div>

        {/* Filters */}
        <Card className="shadow-lg mb-6">
          <CardHeader>
            <CardTitle style={{ textAlign }}>{t('filters')}</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label style={{ textAlign }}>{t('search')}</Label>
                <Input
                  type="text"
                  placeholder={t('searchByName')}
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  style={{ textAlign }}
                />
              </div>

              <div>
                <Label style={{ textAlign }}>{t('role')}</Label>
                <Select value={filterRole} onValueChange={setFilterRole}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{t('all')}</SelectItem>
                    <SelectItem value="admin">{t('admin')}</SelectItem>
                    <SelectItem value="user">{t('user')}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Members List */}
        <div className="space-y-4">
          {filteredUsers.length === 0 ? (
            <Card className="shadow-lg">
              <CardContent className="p-6 text-center">
                <p className="text-gray-600">{t('noData')}</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredUsers.map((user) => (
                <Card key={user.id} className="shadow-lg hover:shadow-xl transition">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3 flex-1">
                        <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center">
                          {user.role === 'admin' ? (
                            <Shield className="w-6 h-6 text-indigo-600" />
                          ) : (
                            <User className="w-6 h-6 text-indigo-600" />
                          )}
                        </div>
                        <div style={{ textAlign }}>
                          <h3 className="font-semibold text-lg">{user.name || 'Unknown'}</h3>
                          <p className="text-sm text-gray-500">{user.email}</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2 mb-4 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">{t('role')}:</span>
                        <span className={`font-semibold ${
                          user.role === 'admin' ? 'text-red-600' : 'text-blue-600'
                        }`}>
                          {user.role === 'admin' ? t('admin') : t('user')}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">{t('joinDate')}:</span>
                        <span className="font-semibold">
                          {new Date(user.createdAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: '2-digit',
                            day: '2-digit',
                          })}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">{t('lastLogin')}:</span>
                        <span className="font-semibold">
                          {new Date(user.lastSignedIn).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: '2-digit',
                            day: '2-digit',
                          })}
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 gap-2"
                        disabled
                      >
                        <Edit2 className="w-4 h-4" />
                        {t('edit')}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
