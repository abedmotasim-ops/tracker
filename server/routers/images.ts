import { protectedProcedure, router } from '../_core/trpc';
import { z } from 'zod';
import { storagePut } from '../storage';
import { getDb } from '../db';
import { coverImages } from '../../drizzle/schema';
import { eq } from 'drizzle-orm';

export const imagesRouter = router({
  // Upload cover image
  uploadCoverImage: protectedProcedure
    .input(
      z.object({
        imageData: z.string(), // base64 encoded image
        fileName: z.string(),
        mimeType: z.string().default('image/jpeg'),
        fileSize: z.number().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
        // Decode base64 image
        const buffer = Buffer.from(input.imageData, 'base64');

        // Upload to S3
        const s3Key = `cover-images/${ctx.user.id}/${Date.now()}-${input.fileName}`;
        const { url } = await storagePut(s3Key, buffer, input.mimeType);

        // Save to database
        const db = await getDb();
        if (!db) {
          throw new Error('Database connection failed');
        }

        // Deactivate previous cover images
        await db
          .update(coverImages)
          .set({ isActive: false })
          .where(eq(coverImages.userId, ctx.user.id));

        // Insert new cover image
        const result = await db.insert(coverImages).values({
          userId: ctx.user.id,
          imageUrl: url,
          s3Key,
          fileName: input.fileName,
          mimeType: input.mimeType,
          fileSize: input.fileSize,
          isActive: true,
        });

        return {
          success: true,
          imageUrl: url,
          s3Key,
          message: 'تم رفع صورة الغلاف بنجاح',
        };
      } catch (error) {
        console.error('Error uploading cover image:', error);
        throw new Error('فشل رفع صورة الغلاف');
      }
    }),

  // Get active cover image
  getActiveCoverImage: protectedProcedure.query(async ({ ctx }) => {
    try {
      const db = await getDb();
      if (!db) {
        return null;
      }

      const result = await db
        .select()
        .from(coverImages)
        .where(eq(coverImages.userId, ctx.user.id))
        .orderBy((t) => t.uploadedAt)
        .limit(1);

      return result.length > 0 ? result[0] : null;
    } catch (error) {
      console.error('Error fetching cover image:', error);
      return null;
    }
  }),

  // Get all cover images
  getAllCoverImages: protectedProcedure.query(async ({ ctx }) => {
    try {
      const db = await getDb();
      if (!db) {
        return [];
      }

      const result = await db
        .select()
        .from(coverImages)
        .where(eq(coverImages.userId, ctx.user.id))
        .orderBy((t) => t.uploadedAt);

      return result;
    } catch (error) {
      console.error('Error fetching cover images:', error);
      return [];
    }
  }),

  // Delete cover image
  deleteCoverImage: protectedProcedure
    .input(z.object({ imageId: z.number() }))
    .mutation(async ({ ctx, input }) => {
      try {
        const db = await getDb();
        if (!db) {
          throw new Error('Database connection failed');
        }

        // Verify ownership
        const image = await db
          .select()
          .from(coverImages)
          .where(eq(coverImages.id, input.imageId))
          .limit(1);

        if (image.length === 0 || image[0].userId !== ctx.user.id) {
          throw new Error('غير مصرح بحذف هذه الصورة');
        }

        // Delete from database
        await db.delete(coverImages).where(eq(coverImages.id, input.imageId));

        return {
          success: true,
          message: 'تم حذف الصورة بنجاح',
        };
      } catch (error) {
        console.error('Error deleting cover image:', error);
        throw new Error('فشل حذف الصورة');
      }
    }),
});
