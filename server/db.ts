import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, activities, InsertActivity, invoices, InsertInvoice, googleSheetsSync, InsertGoogleSheetsSync, googleDriveSettings, InsertGoogleDriveSettings } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Activities queries
export async function createActivity(userId: number, activity: Omit<InsertActivity, 'userId'>) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  
  const result = await db.insert(activities).values({
    ...activity,
    userId,
  });
  
  return result;
}

export async function getActivitiesByUser(userId: number) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  
  return db.select().from(activities).where(eq(activities.userId, userId));
}

export async function getActivityById(id: number) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  
  const result = await db.select().from(activities).where(eq(activities.id, id)).limit(1);
  return result[0];
}

// Invoices queries
export async function createInvoice(invoice: InsertInvoice) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  
  return db.insert(invoices).values(invoice);
}

export async function getInvoicesByActivityId(activityId: number) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  
  return db.select().from(invoices).where(eq(invoices.activityId, activityId));
}

// Google Sheets Sync queries
export async function getGoogleSheetsSyncByUserId(userId: number) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  
  const result = await db.select().from(googleSheetsSync).where(eq(googleSheetsSync.userId, userId)).limit(1);
  return result[0];
}

export async function upsertGoogleSheetsSync(userId: number, sync: Omit<InsertGoogleSheetsSync, 'userId'>) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  
  return db.insert(googleSheetsSync).values({
    ...sync,
    userId,
  }).onDuplicateKeyUpdate({
    set: sync,
  });
}

// Google Drive Settings queries
export async function getGoogleDriveSettingsByUserId(userId: number) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  
  const result = await db.select().from(googleDriveSettings).where(eq(googleDriveSettings.userId, userId)).limit(1);
  return result[0];
}

export async function upsertGoogleDriveSettings(userId: number, settings: Omit<InsertGoogleDriveSettings, 'userId'>) {
  const db = await getDb();
  if (!db) throw new Error('Database not available');
  
  return db.insert(googleDriveSettings).values({
    ...settings,
    userId,
  }).onDuplicateKeyUpdate({
    set: settings,
  });
}
