import { z } from 'zod';
import { protectedProcedure, router } from '../_core/trpc';
import { getDb } from '../db';
import { TRPCError } from '@trpc/server';
import { users } from '../../drizzle/schema';

export const usersRouter = router({
  /**
   * Get all users
   */
  list: protectedProcedure.query(async ({ ctx }) => {
    try {
      const db = await getDb();
      if (!db) throw new Error('Database not available');
      const allUsers = await db.select().from(users);
      return allUsers;
    } catch (error) {
      console.error('Error fetching users:', error);
      throw new TRPCError({
        code: 'INTERNAL_SERVER_ERROR',
        message: 'حدث خطأ أثناء جلب المستخدمين',
      });
    }
  }),
});
