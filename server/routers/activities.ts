import { z } from 'zod';
import { eq } from 'drizzle-orm';
import { protectedProcedure, router } from '../_core/trpc';
import { createActivity, getActivitiesByUser, getActivityById, getDb } from '../db';
import { TRPCError } from '@trpc/server';
import { activities } from '../../drizzle/schema';

const createActivitySchema = z.object({
  type: z.enum(['food', 'water', 'medical', 'education', 'food_packages', 'health_packages', 'other']),
  date: z.date(),
  location: z.string().min(1, 'الموقع مطلوب'),
  locationCoordinates: z.string().optional(),
  beneficiaries: z.number().int().min(0),
  amount: z.number().int().min(0),
  currency: z.string().default('USD'),
  description: z.string().optional(),
  quantity: z.string().optional(),
  startTime: z.string().optional(),
  endTime: z.string().optional(),
  teamMembers: z.array(z.string()).optional(),
});

export const activitiesRouter = router({
  /**
   * Create a new activity
   */
  create: protectedProcedure
    .input(createActivitySchema)
    .mutation(async ({ ctx, input }) => {
      try {
        const result = await createActivity(ctx.user.id, {
          type: input.type,
          date: input.date,
          location: input.location,
          locationCoordinates: input.locationCoordinates,
          beneficiaries: input.beneficiaries,
          amount: input.amount,
          currency: input.currency,
          description: input.description,
          quantity: input.quantity,
          startTime: input.startTime,
          endTime: input.endTime,
          teamMembers: input.teamMembers ? JSON.stringify(input.teamMembers) : undefined,
        });

        return {
          success: true,
          message: 'تم إضافة النشاط بنجاح',
        };
      } catch (error) {
        console.error('Error creating activity:', error);
        throw new TRPCError({
          code: 'INTERNAL_SERVER_ERROR',
          message: 'حدث خطأ أثناء إضافة النشاط',
        });
      }
    }),

  /**
   * Get all activities for the current user
   */
  list: protectedProcedure.query(async ({ ctx }) => {
    try {
      const activities = await getActivitiesByUser(ctx.user.id);
      return activities;
    } catch (error) {
      console.error('Error fetching activities:', error);
      throw new TRPCError({
        code: 'INTERNAL_SERVER_ERROR',
        message: 'حدث خطأ أثناء جلب النشاطات',
      });
    }
  }),

  /**
   * Get activity by ID
   */
  getById: protectedProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ ctx, input }) => {
      try {
        const activity = await getActivityById(input.id);

        if (!activity) {
          throw new TRPCError({
            code: 'NOT_FOUND',
            message: 'النشاط غير موجود',
          });
        }

        // Verify ownership
        if (activity.userId !== ctx.user.id) {
          throw new TRPCError({
            code: 'FORBIDDEN',
            message: 'ليس لديك صلاحية للوصول إلى هذا النشاط',
          });
        }

        return activity;
      } catch (error) {
        if (error instanceof TRPCError) throw error;
        console.error('Error fetching activity:', error);
        throw new TRPCError({
          code: 'INTERNAL_SERVER_ERROR',
          message: 'حدث خطأ أثناء جلب النشاط',
        });
      }
    }),

  /**
   * Update an activity
   */
  update: protectedProcedure
    .input(z.object({
      id: z.number(),
      type: z.enum(['food', 'water', 'medical', 'education', 'food_packages', 'health_packages', 'other']),
      date: z.date(),
      location: z.string().min(1, 'الموقع مطلوب'),
      locationCoordinates: z.string().optional(),
      beneficiaries: z.number().int().min(0),
      amount: z.number().int().min(0),
      currency: z.string().default('USD'),
      description: z.string().optional(),
      quantity: z.string().optional(),
      startTime: z.string().optional(),
      endTime: z.string().optional(),
      teamMembers: z.array(z.string()).optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      try {
        const activity = await getActivityById(input.id);

        if (!activity) {
          throw new TRPCError({
            code: 'NOT_FOUND',
            message: 'النشاط غير موجود',
          });
        }

        // Verify ownership
        if (activity.userId !== ctx.user.id) {
          throw new TRPCError({
            code: 'FORBIDDEN',
            message: 'ليس لديك صلاحية لتعديل هذا النشاط',
          });
        }

        const db = await getDb();
        if (!db) throw new Error('Database not available');

        await db.update(activities).set({
          type: input.type,
          date: input.date,
          location: input.location,
          locationCoordinates: input.locationCoordinates,
          beneficiaries: input.beneficiaries,
          amount: input.amount,
          currency: input.currency,
          description: input.description,
          quantity: input.quantity,
          startTime: input.startTime,
          endTime: input.endTime,
          teamMembers: input.teamMembers ? JSON.stringify(input.teamMembers) : null,
          updatedAt: new Date(),
        }).where(eq(activities.id, input.id));

        return {
          success: true,
          message: 'تم تحديث النشاط بنجاح',
        };
      } catch (error) {
        if (error instanceof TRPCError) throw error;
        console.error('Error updating activity:', error);
        throw new TRPCError({
          code: 'INTERNAL_SERVER_ERROR',
          message: 'حدث خطأ أثناء تحديث النشاط',
        });
      }
    }),

  /**
   * Delete an activity
   */
  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      try {
        const activity = await getActivityById(input.id);

        if (!activity) {
          throw new TRPCError({
            code: 'NOT_FOUND',
            message: 'النشاط غير موجود',
          });
        }

        // Verify ownership
        if (activity.userId !== ctx.user.id) {
          throw new TRPCError({
            code: 'FORBIDDEN',
            message: 'ليس لديك صلاحية لحذف هذا النشاط',
          });
        }

        // Delete the activity
        const db = await getDb();
        if (!db) throw new Error('Database not available');
        await db.delete(activities).where(eq(activities.id, input.id));

        return {
          success: true,
          message: 'تم حذف النشاط بنجاح',
        };
      } catch (error) {
        if (error instanceof TRPCError) throw error;
        console.error('Error deleting activity:', error);
        throw new TRPCError({
          code: 'INTERNAL_SERVER_ERROR',
          message: 'حدث خطأ أثناء حذف النشاط',
        });
      }
    }),

  /**
   * Get statistics for activities
   */
  getStats: protectedProcedure.query(async ({ ctx }) => {
    try {
      const activities = await getActivitiesByUser(ctx.user.id);

      const stats: any = {
        totalActivities: activities.length,
        totalBeneficiaries: activities.reduce((sum, a) => sum + a.beneficiaries, 0),
        totalAmount: activities.reduce((sum, a) => sum + a.amount, 0),
        byType: {
          food: { count: 0, beneficiaries: 0, amount: 0 },
          water: { count: 0, beneficiaries: 0, amount: 0 },
          medical: { count: 0, beneficiaries: 0, amount: 0 },
          education: { count: 0, beneficiaries: 0, amount: 0 },
          food_packages: { count: 0, beneficiaries: 0, amount: 0 },
          health_packages: { count: 0, beneficiaries: 0, amount: 0 },
          other: { count: 0, beneficiaries: 0, amount: 0 },
        },
      };

      activities.forEach((activity) => {
        const type = activity.type;
        if (stats.byType[type]) {
          stats.byType[type].count += 1;
          stats.byType[type].beneficiaries += activity.beneficiaries;
          stats.byType[type].amount += activity.amount;
        }
      });

      return stats;
    } catch (error) {
      console.error('Error fetching stats:', error);
      throw new TRPCError({
        code: 'INTERNAL_SERVER_ERROR',
        message: 'حدث خطأ أثناء جلب الإحصائيات',
      });
    }
  }),
});
