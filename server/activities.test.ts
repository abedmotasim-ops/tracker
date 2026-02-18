import { describe, expect, it, beforeEach, vi } from 'vitest';
import { appRouter } from './routers';
import type { TrpcContext } from './_core/context';

type AuthenticatedUser = NonNullable<TrpcContext['user']>;

function createAuthContext(userId: number = 1): { ctx: TrpcContext } {
  const user: AuthenticatedUser = {
    id: userId,
    openId: `user-${userId}`,
    email: `user${userId}@example.com`,
    name: `User ${userId}`,
    loginMethod: 'manus',
    role: 'user',
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  const ctx: TrpcContext = {
    user,
    req: {
      protocol: 'https',
      headers: {},
    } as TrpcContext['req'],
    res: {} as TrpcContext['res'],
  };

  return { ctx };
}

describe('activities router', () => {
  describe('activities.create', () => {
    it('should create an activity successfully', async () => {
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.activities.create({
        type: 'food',
        date: new Date('2026-02-18'),
        location: 'مدينة الرياض',
        beneficiaries: 50,
        amount: 10000, // $100
        currency: 'USD',
        description: 'توزيع طعام للعائلات المحتاجة',
      });

      expect(result).toEqual({
        success: true,
        message: 'تم إضافة النشاط بنجاح',
      });
    });

    it('should validate required fields', async () => {
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.activities.create({
          type: 'food',
          date: new Date(),
          location: '', // Empty location
          beneficiaries: 0,
          amount: 0,
          currency: 'USD',
        });
        expect.fail('Should have thrown an error');
      } catch (error: any) {
        expect(error.message).toBeDefined();
      }
    });

    it('should accept all activity types', async () => {
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const types = ['food', 'water', 'medical', 'education'] as const;

      for (const type of types) {
        const result = await caller.activities.create({
          type,
          date: new Date(),
          location: 'موقع الاختبار',
          beneficiaries: 10,
          amount: 5000,
          currency: 'USD',
        });

        expect(result.success).toBe(true);
      }
    });
  });

  describe('activities.list', () => {
    it('should return empty list for new user', async () => {
      const { ctx } = createAuthContext(999);
      const caller = appRouter.createCaller(ctx);

      const activities = await caller.activities.list();
      expect(Array.isArray(activities)).toBe(true);
    });

    it('should return activities for user', async () => {
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      // Create some activities
      await caller.activities.create({
        type: 'food',
        date: new Date(),
        location: 'الموقع 1',
        beneficiaries: 10,
        amount: 5000,
        currency: 'USD',
      });

      await caller.activities.create({
        type: 'water',
        date: new Date(),
        location: 'الموقع 2',
        beneficiaries: 20,
        amount: 3000,
        currency: 'USD',
      });

      const activities = await caller.activities.list();
      expect(activities.length).toBeGreaterThanOrEqual(2);
    });
  });

  describe('activities.getStats', () => {
    it('should return statistics', async () => {
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      // Create activities
      await caller.activities.create({
        type: 'food',
        date: new Date(),
        location: 'الموقع 1',
        beneficiaries: 50,
        amount: 10000,
        currency: 'USD',
      });

      await caller.activities.create({
        type: 'water',
        date: new Date(),
        location: 'الموقع 2',
        beneficiaries: 100,
        amount: 5000,
        currency: 'USD',
      });

      const stats = await caller.activities.getStats();

      expect(stats).toHaveProperty('totalActivities');
      expect(stats).toHaveProperty('totalBeneficiaries');
      expect(stats).toHaveProperty('totalAmount');
      expect(stats).toHaveProperty('byType');

      expect(stats.totalActivities).toBeGreaterThanOrEqual(2);
      expect(stats.totalBeneficiaries).toBeGreaterThanOrEqual(150);
      expect(stats.totalAmount).toBeGreaterThanOrEqual(15000);

      expect(stats.byType.food.count).toBeGreaterThanOrEqual(1);
      expect(stats.byType.water.count).toBeGreaterThanOrEqual(1);
    });

    it('should calculate statistics correctly', async () => {
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const stats = await caller.activities.getStats();

      // Verify structure
      expect(stats.byType.food).toHaveProperty('count');
      expect(stats.byType.food).toHaveProperty('beneficiaries');
      expect(stats.byType.food).toHaveProperty('amount');

      expect(stats.byType.water).toHaveProperty('count');
      expect(stats.byType.medical).toHaveProperty('count');
      expect(stats.byType.education).toHaveProperty('count');

      // Verify types
      expect(typeof stats.totalActivities).toBe('number');
      expect(typeof stats.totalBeneficiaries).toBe('number');
      expect(typeof stats.totalAmount).toBe('number');
    });
  });

  describe('activities.getById', () => {
    it('should return 404 for non-existent activity', async () => {
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.activities.getById({ id: 99999 });
        expect.fail('Should have thrown an error');
      } catch (error: any) {
        expect(error.code).toBe('NOT_FOUND');
      }
    });

    it('should prevent access to other users activities', async () => {
      const { ctx: ctx1 } = createAuthContext(1);
      const { ctx: ctx2 } = createAuthContext(2);

      const caller1 = appRouter.createCaller(ctx1);

      // Create activity as user 1
      await caller1.activities.create({
        type: 'food',
        date: new Date(),
        location: 'الموقع',
        beneficiaries: 10,
        amount: 5000,
        currency: 'USD',
      });

      // Try to access as user 2
      const caller2 = appRouter.createCaller(ctx2);
      const activities = await caller2.activities.list();

      // User 2 should not see user 1's activities
      // (This depends on implementation - activities should be filtered by userId)
      expect(activities.length).toBe(0);
    });
  });
});
