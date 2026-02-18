import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// Activity types enum
export const activityTypes = [
  'food',           // طعام
  'water',          // مياه
  'medical',        // نقطة طبية
  'education',      // مدرسة
  'food_packages',  // طرود غذائية
  'health_packages', // طرود صحية
  'other',          // أخرى
] as const;

export type ActivityType = (typeof activityTypes)[number];

// Team members
export const teamMembers = [
  'معتصم',
  'نبيل',
  'عبد الرحمن',
  'شرين',
  'نهاية',
  'حنين',
] as const;

export type TeamMember = (typeof teamMembers)[number];

/**
 * Activities table - stores daily activities/initiatives
 */
export const activities = mysqlTable('activities', {
  id: int('id').autoincrement().primaryKey(),
  userId: int('userId').notNull().references(() => users.id),
  type: varchar('type', { length: 32 }).notNull(),
  date: timestamp('date').notNull(),
  location: varchar('location', { length: 255 }).notNull(),
  locationCoordinates: varchar('locationCoordinates', { length: 100 }),
  beneficiaries: int('beneficiaries').notNull().default(0),
  amount: int('amount').notNull().default(0),
  currency: varchar('currency', { length: 3 }).default('USD').notNull(),
  description: text('description'),
  quantity: varchar('quantity', { length: 255 }),
  startTime: varchar('startTime', { length: 5 }),
  endTime: varchar('endTime', { length: 5 }),
  teamMembers: text('teamMembers'),
  googleSheetsRowId: varchar('googleSheetsRowId', { length: 255 }),
  createdAt: timestamp('createdAt').defaultNow().notNull(),
  updatedAt: timestamp('updatedAt').defaultNow().onUpdateNow().notNull(),
});

export type Activity = typeof activities.$inferSelect;
export type InsertActivity = typeof activities.$inferInsert;

/**
 * Invoices/Notifications table - stores invoice files, payment notifications, and transfers
 */
export const invoices = mysqlTable('invoices', {
  id: int('id').autoincrement().primaryKey(),
  activityId: int('activityId').notNull().references(() => activities.id, { onDelete: 'cascade' }),
  fileName: varchar('fileName', { length: 255 }).notNull(),
  fileUrl: text('fileUrl').notNull(),
  googleDriveFileId: varchar('googleDriveFileId', { length: 255 }),
  mimeType: varchar('mimeType', { length: 100 }).default('application/pdf'),
  fileSize: int('fileSize'),
  fileType: varchar('fileType', { length: 50 }).default('invoice'),
  uploadedAt: timestamp('uploadedAt').defaultNow().notNull(),
  createdAt: timestamp('createdAt').defaultNow().notNull(),
});

export type Invoice = typeof invoices.$inferSelect;
export type InsertInvoice = typeof invoices.$inferInsert;

/**
 * Google Sheets Integration - tracks sync status
 */
export const googleSheetsSync = mysqlTable('googleSheetsSync', {
  id: int('id').autoincrement().primaryKey(),
  userId: int('userId').notNull().references(() => users.id),
  spreadsheetId: varchar('spreadsheetId', { length: 255 }).notNull(),
  sheetName: varchar('sheetName', { length: 255 }).notNull().default('Activities'),
  lastSyncAt: timestamp('lastSyncAt'),
  createdAt: timestamp('createdAt').defaultNow().notNull(),
  updatedAt: timestamp('updatedAt').defaultNow().onUpdateNow().notNull(),
});

export type GoogleSheetsSync = typeof googleSheetsSync.$inferSelect;
export type InsertGoogleSheetsSync = typeof googleSheetsSync.$inferInsert;

/**
 * Google Drive Integration - tracks folder and settings
 */
export const googleDriveSettings = mysqlTable('googleDriveSettings', {
  id: int('id').autoincrement().primaryKey(),
  userId: int('userId').notNull().references(() => users.id),
  folderId: varchar('folderId', { length: 255 }).notNull(),
  folderName: varchar('folderName', { length: 255 }).notNull().default('Institution Activities'),
  createdAt: timestamp('createdAt').defaultNow().notNull(),
  updatedAt: timestamp('updatedAt').defaultNow().onUpdateNow().notNull(),
});

export type GoogleDriveSettings = typeof googleDriveSettings.$inferSelect;
export type InsertGoogleDriveSettings = typeof googleDriveSettings.$inferInsert;
