import type { User } from '../drizzle/schema';
import { TRPCError } from '@trpc/server';

export type UserRole = 'admin' | 'user' | 'doctor' | 'photographer';

/**
 * التحقق من صلاحيات المستخدم
 */
export const permissions = {
  /**
   * Admin: كل الصلاحيات
   */
  isAdmin: (user: User): boolean => user.role === 'admin',

  /**
   * Doctor: إضافة نشاطات طبية + إدارة الأدوية
   */
  isDoctor: (user: User): boolean => user.role === 'doctor',

  /**
   * Photographer: إضافة الصور والفيديوهات فقط
   */
  isPhotographer: (user: User): boolean => user.role === 'photographer',

  /**
   * التحقق من إمكانية تعديل النشاط (المالك أو Admin)
   */
  canEditActivity: (user: User, activityUserId: number): boolean => {
    return user.role === 'admin' || user.id === activityUserId;
  },

  /**
   * التحقق من إمكانية حذف النشاط (المالك أو Admin)
   */
  canDeleteActivity: (user: User, activityUserId: number): boolean => {
    return user.role === 'admin' || user.id === activityUserId;
  },

  /**
   * التحقق من إمكانية إضافة نشاط طبي (Doctor أو Admin)
   */
  canAddMedicalActivity: (user: User): boolean => {
    return user.role === 'admin' || user.role === 'doctor';
  },

  /**
   * التحقق من إمكانية إدارة الأدوية (Doctor أو Admin)
   */
  canManageMedicines: (user: User): boolean => {
    return user.role === 'admin' || user.role === 'doctor';
  },

  /**
   * التحقق من إمكانية إضافة الصور (Photographer أو Admin)
   */
  canAddPhotos: (user: User): boolean => {
    return user.role === 'admin' || user.role === 'photographer';
  },

  /**
   * التحقق من إمكانية إدارة الأعضاء (Admin فقط)
   */
  canManageMembers: (user: User): boolean => {
    return user.role === 'admin';
  },

  /**
   * التحقق من إمكانية عرض الإحصائيات (جميع المستخدمين)
   */
  canViewStatistics: (user: User): boolean => {
    return true;
  },

  /**
   * التحقق من إمكانية عرض التقارير (Admin أو Doctor)
   */
  canViewReports: (user: User): boolean => {
    return user.role === 'admin' || user.role === 'doctor';
  },
};

/**
 * دوال مساعدة للرفع
 */
export const throwPermissionError = (message: string = 'ليس لديك صلاحية للقيام بهذا الإجراء') => {
  throw new TRPCError({
    code: 'FORBIDDEN',
    message,
  });
};

export const requireAdmin = (user: User) => {
  if (!permissions.isAdmin(user)) {
    throwPermissionError('هذا الإجراء متاح للمسؤولين فقط');
  }
};

export const requireDoctor = (user: User) => {
  if (!permissions.isDoctor(user) && !permissions.isAdmin(user)) {
    throwPermissionError('هذا الإجراء متاح للأطباء والمسؤولين فقط');
  }
};

export const requirePhotographer = (user: User) => {
  if (!permissions.isPhotographer(user) && !permissions.isAdmin(user)) {
    throwPermissionError('هذا الإجراء متاح للمصورين والمسؤولين فقط');
  }
};
