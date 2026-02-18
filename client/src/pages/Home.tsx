import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { getLoginUrl } from "@/const";

export default function Home() {
  const { user, loading, isAuthenticated } = useAuth();
  const [, navigate] = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">جاري التحميل...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
        <div className="max-w-md w-full text-center">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">متتبع نشاطات المؤسسة</h1>
            <p className="text-gray-600 text-lg">
              نظام متكامل لتسجيل وإدارة المبادرات الخيرية والنشاطات اليومية
            </p>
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
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                  <span className="text-orange-600 font-bold">✓</span>
                </div>
                <p className="text-gray-700 text-right">ربط مع Google Sheets و Drive</p>
              </div>
            </div>
          </div>

          <a href={getLoginUrl()}>
            <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-6 text-lg rounded-lg">
              تسجيل الدخول
            </Button>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">مرحباً، {user?.name}</h1>
            <p className="text-gray-600 mt-2">لوحة تحكم متتبع نشاطات المؤسسة</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <button
            onClick={() => navigate('/activities/new')}
            className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition cursor-pointer border-r-4 border-blue-600"
          >
            <div className="text-3xl mb-2">📝</div>
            <h3 className="text-lg font-bold text-gray-900 text-right">إضافة نشاط</h3>
            <p className="text-gray-600 text-sm text-right mt-2">تسجيل نشاط جديد</p>
          </button>

          <button
            onClick={() => navigate('/activities')}
            className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition cursor-pointer border-r-4 border-green-600"
          >
            <div className="text-3xl mb-2">📊</div>
            <h3 className="text-lg font-bold text-gray-900 text-right">النشاطات</h3>
            <p className="text-gray-600 text-sm text-right mt-2">عرض جميع النشاطات</p>
          </button>

          <button
            onClick={() => navigate('/statistics')}
            className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition cursor-pointer border-r-4 border-purple-600"
          >
            <div className="text-3xl mb-2">📈</div>
            <h3 className="text-lg font-bold text-gray-900 text-right">الإحصائيات</h3>
            <p className="text-gray-600 text-sm text-right mt-2">عرض الإحصائيات</p>
          </button>

          <button
            onClick={() => navigate('/reports')}
            className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition cursor-pointer border-r-4 border-orange-600"
          >
            <div className="text-3xl mb-2">📋</div>
            <h3 className="text-lg font-bold text-gray-900 text-right">التقارير</h3>
            <p className="text-gray-600 text-sm text-right mt-2">التقارير الشهرية</p>
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-right">ابدأ الآن</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-right">
              <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">1️⃣</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">أضف نشاطاتك</h3>
              <p className="text-gray-600 text-sm">
                سجل النشاطات اليومية من خلال النموذج البسيط والسهل
              </p>
            </div>
            <div className="text-right">
              <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">2️⃣</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">أرفع الفواتير</h3>
              <p className="text-gray-600 text-sm">
                احفظ الفواتير والمستندات في Google Drive بسهولة
              </p>
            </div>
            <div className="text-right">
              <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">3️⃣</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">اعرض التقارير</h3>
              <p className="text-gray-600 text-sm">
                احصل على تقارير شهرية شاملة وإحصائيات مفصلة
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
