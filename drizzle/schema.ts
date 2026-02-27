import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, boolean } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin", "doctor", "photographer"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// Activity types enum
export const activityTypes = [
  'food',
  'water',
  'medical',
  'education',
  'food_packages',
  'health_packages',
  'other',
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
  customActivityType: varchar('customActivityType', { length: 255 }),
  googleSheetsRowId: varchar('googleSheetsRowId', { length: 255 }),
  createdAt: timestamp('createdAt').defaultNow().notNull(),
  updatedAt: timestamp('updatedAt').defaultNow().onUpdateNow().notNull(),
});

export type Activity = typeof activities.$inferSelect;
export type InsertActivity = typeof activities.$inferInsert;

/**
 * Activity edits history - tracks changes to activities
 */
export const activityEdits = mysqlTable('activityEdits', {
  id: int('id').autoincrement().primaryKey(),
  activityId: int('activityId').notNull().references(() => activities.id, { onDelete: 'cascade' }),
  userId: int('userId').notNull().references(() => users.id),
  changedFields: text('changedFields'), // JSON of changed fields
  oldValues: text('oldValues'), // JSON of old values
  newValues: text('newValues'), // JSON of new values
  editedAt: timestamp('editedAt').defaultNow().notNull(),
});

export type ActivityEdit = typeof activityEdits.$inferSelect;
export type InsertActivityEdit = typeof activityEdits.$inferInsert;

/**
 * Invoices/Notifications table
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
 * Members/Access control - manage who has access to the organization
 */
export const organizationMembers = mysqlTable('organizationMembers', {
  id: int('id').autoincrement().primaryKey(),
  userId: int('userId').notNull().references(() => users.id, { onDelete: 'cascade' }),
  membershipType: mysqlEnum('membershipType', ['owner', 'editor', 'viewer']).notNull().default('viewer'),
  joinedAt: timestamp('joinedAt').defaultNow().notNull(),
  createdAt: timestamp('createdAt').defaultNow().notNull(),
  updatedAt: timestamp('updatedAt').defaultNow().onUpdateNow().notNull(),
});

export type OrganizationMember = typeof organizationMembers.$inferSelect;

/**
 * Medical Medicines/Supplies - list of medicines for medical activities
 */
export const medicalMedicines = mysqlTable('medicalMedicines', {
  id: int('id').autoincrement().primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  category: varchar('category', { length: 100 }).notNull(),
  unit: varchar('unit', { length: 50 }).default('piece'),
  quantity: int('quantity').default(0),
  createdAt: timestamp('createdAt').defaultNow().notNull(),
  updatedAt: timestamp('updatedAt').defaultNow().onUpdateNow().notNull(),
});

export type MedicalMedicine = typeof medicalMedicines.$inferSelect;
export type InsertMedicalMedicine = typeof medicalMedicines.$inferInsert;

/**
 * Activity Medicines - tracks medicines used in medical activities
 */
export const activityMedicines = mysqlTable('activityMedicines', {
  id: int('id').autoincrement().primaryKey(),
  activityId: int('activityId').notNull().references(() => activities.id, { onDelete: 'cascade' }),
  medicineId: int('medicineId').notNull().references(() => medicalMedicines.id),
  quantity: int('quantity').notNull().default(1),
  notes: text('notes'),
  createdAt: timestamp('createdAt').defaultNow().notNull(),
});

export type ActivityMedicine = typeof activityMedicines.$inferSelect;
export type InsertActivityMedicine = typeof activityMedicines.$inferInsert;

/**
 * Camps - stores food distribution camps
 */
export const camps = mysqlTable('camps', {
  id: int('id').autoincrement().primaryKey(),
  name: varchar('name', { length: 255 }).notNull().unique(),
  location: varchar('location', { length: 255 }),
  description: text('description'),
  createdAt: timestamp('createdAt').defaultNow().notNull(),
  updatedAt: timestamp('updatedAt').defaultNow().onUpdateNow().notNull(),
});

export type Camp = typeof camps.$inferSelect;
export type InsertCamp = typeof camps.$inferInsert;

/**
 * Activity Incentives - tracks incentives/wages for activities
 */
export const activityIncentives = mysqlTable('activityIncentives', {
  id: int('id').autoincrement().primaryKey(),
  activityId: int('activityId').notNull().references(() => activities.id, { onDelete: 'cascade' }),
  amount: int('amount').notNull(),
  currency: varchar('currency', { length: 3 }).default('USD'),
  notes: text('notes'),
  createdAt: timestamp('createdAt').defaultNow().notNull(),
});

export type ActivityIncentive = typeof activityIncentives.$inferSelect;
export type InsertActivityIncentive = typeof activityIncentives.$inferInsert;
export type InsertOrganizationMember = typeof organizationMembers.$inferInsert;

/**
 * Google Sheets Integration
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
 * Cover Images - stores cover photos for the organization
 */
export const coverImages = mysqlTable('coverImages', {
  id: int('id').autoincrement().primaryKey(),
  userId: int('userId').notNull().references(() => users.id),
  imageUrl: text('imageUrl').notNull(),
  s3Key: varchar('s3Key', { length: 255 }).notNull(),
  fileName: varchar('fileName', { length: 255 }).notNull(),
  mimeType: varchar('mimeType', { length: 100 }).default('image/jpeg'),
  fileSize: int('fileSize'),
  isActive: boolean('isActive').default(true),
  uploadedAt: timestamp('uploadedAt').defaultNow().notNull(),
  createdAt: timestamp('createdAt').defaultNow().notNull(),
});

export type CoverImage = typeof coverImages.$inferSelect;
export type InsertCoverImage = typeof coverImages.$inferInsert;

/**
 * Google Drive Integration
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
