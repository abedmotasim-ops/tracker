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
  'food',      // طعام
  'water',     // مياه
  'medical',   // نقطة طبية
  'education', // مدرسة
] as const;

export type ActivityType = (typeof activityTypes)[number];

/**
 * Activities table - stores daily activities/initiatives
 */
export const activities = mysqlTable('activities', {
  id: int('id').autoincrement().primaryKey(),
  userId: int('userId').notNull().references(() => users.id),
  type: varchar('type', { length: 32 }).notNull(), // food, water, medical, education
  date: timestamp('date').notNull(), // Activity date
  location: varchar('location', { length: 255 }).notNull(), // Location of activity
  beneficiaries: int('beneficiaries').notNull().default(0), // Number of beneficiaries
  amount: int('amount').notNull().default(0), // Amount in cents (e.g., 10000 = $100)
  currency: varchar('currency', { length: 3 }).default('USD').notNull(),
  description: text('description'), // Additional notes
  googleSheetsRowId: varchar('googleSheetsRowId', { length: 255 }), // Reference to Google Sheets row
  createdAt: timestamp('createdAt').defaultNow().notNull(),
  updatedAt: timestamp('updatedAt').defaultNow().onUpdateNow().notNull(),
});

export type Activity = typeof activities.$inferSelect;
export type InsertActivity = typeof activities.$inferInsert;

/**
 * Invoices table - stores invoice files and metadata
 */
export const invoices = mysqlTable('invoices', {
  id: int('id').autoincrement().primaryKey(),
  activityId: int('activityId').notNull().references(() => activities.id, { onDelete: 'cascade' }),
  fileName: varchar('fileName', { length: 255 }).notNull(),
  fileUrl: text('fileUrl').notNull(), // URL to file (Google Drive or S3)
  googleDriveFileId: varchar('googleDriveFileId', { length: 255 }), // Google Drive file ID
  mimeType: varchar('mimeType', { length: 100 }).default('application/pdf'),
  fileSize: int('fileSize'), // File size in bytes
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
  folderId: varchar('folderId', { length: 255 }).notNull(), // Google Drive folder ID
  folderName: varchar('folderName', { length: 255 }).notNull().default('Institution Activities'),
  createdAt: timestamp('createdAt').defaultNow().notNull(),
  updatedAt: timestamp('updatedAt').defaultNow().onUpdateNow().notNull(),
});

export type GoogleDriveSettings = typeof googleDriveSettings.$inferSelect;
export type InsertGoogleDriveSettings = typeof googleDriveSettings.$inferInsert;