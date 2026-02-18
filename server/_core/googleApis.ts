/**
 * Google APIs Integration
 * Handles Google Sheets and Google Drive API interactions
 */

import { google } from 'googleapis';

/**
 * Initialize Google Sheets API client
 */
export function getSheetsClient(auth: any) {
  return google.sheets({ version: 'v4', auth });
}

/**
 * Initialize Google Drive API client
 */
export function getDriveClient(auth: any) {
  return google.drive({ version: 'v3', auth });
}

/**
 * Append activity data to Google Sheets
 */
export async function appendActivityToSheet(
  auth: any,
  spreadsheetId: string,
  sheetName: string,
  activity: {
    date: string;
    type: string;
    location: string;
    beneficiaries: number;
    amount: number;
    currency: string;
    description?: string;
  }
) {
  const sheets = getSheetsClient(auth);

  const values = [
    [
      activity.date,
      activity.type,
      activity.location,
      activity.beneficiaries,
      activity.amount,
      activity.currency,
      activity.description || '',
    ],
  ];

  const response = await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: `${sheetName}!A:G`,
    valueInputOption: 'USER_ENTERED',
    requestBody: {
      values,
    },
  });

  return response.data;
}

/**
 * Get all activities from Google Sheets
 */
export async function getActivitiesFromSheet(
  auth: any,
  spreadsheetId: string,
  sheetName: string
) {
  const sheets = getSheetsClient(auth);

  const response = await sheets.spreadsheets.values.get({
    spreadsheetId,
    range: `${sheetName}!A:G`,
  });

  return response.data.values || [];
}

/**
 * Create a new folder in Google Drive
 */
export async function createDriveFolder(
  auth: any,
  folderName: string,
  parentFolderId?: string
) {
  const drive = getDriveClient(auth);

  const fileMetadata = {
    name: folderName,
    mimeType: 'application/vnd.google-apps.folder',
    ...(parentFolderId && { parents: [parentFolderId] }),
  };

  const response = await drive.files.create({
    requestBody: fileMetadata,
    fields: 'id, name, webViewLink',
  });

  return response.data;
}

/**
 * Upload file to Google Drive
 */
export async function uploadFileToDrive(
  auth: any,
  fileName: string,
  fileContent: Buffer,
  mimeType: string,
  parentFolderId?: string
) {
  const drive = getDriveClient(auth);

  const fileMetadata = {
    name: fileName,
    ...(parentFolderId && { parents: [parentFolderId] }),
  };

  const media = {
    mimeType,
    body: fileContent,
  };

  const response = await drive.files.create({
    requestBody: fileMetadata,
    media,
    fields: 'id, name, webViewLink, mimeType, size',
  });

  return response.data;
}

/**
 * Get list of files in a Google Drive folder
 */
export async function listDriveFiles(
  auth: any,
  folderId: string
) {
  const drive = getDriveClient(auth);

  const response = await drive.files.list({
    q: `'${folderId}' in parents and trashed=false`,
    spaces: 'drive',
    fields: 'files(id, name, webViewLink, mimeType, size, createdTime)',
    pageSize: 100,
  });

  return response.data.files || [];
}

/**
 * Delete file from Google Drive
 */
export async function deleteFileFromDrive(
  auth: any,
  fileId: string
) {
  const drive = getDriveClient(auth);

  await drive.files.delete({
    fileId,
  });
}

/**
 * Create headers row in Google Sheets
 */
export async function createSheetsHeaders(
  auth: any,
  spreadsheetId: string,
  sheetName: string
) {
  const sheets = getSheetsClient(auth);

  const headers = [
    ['التاريخ', 'نوع النشاط', 'الموقع', 'عدد المستفيدين', 'القيمة', 'العملة', 'الملاحظات'],
  ];

  const response = await sheets.spreadsheets.values.update({
    spreadsheetId,
    range: `${sheetName}!A1:G1`,
    valueInputOption: 'USER_ENTERED',
    requestBody: {
      values: headers,
    },
  });

  return response.data;
}

/**
 * Create a new spreadsheet
 */
export async function createSpreadsheet(
  auth: any,
  title: string
) {
  const sheets = getSheetsClient(auth);

  const response = await sheets.spreadsheets.create({
    requestBody: {
      properties: {
        title,
      },
      sheets: [
        {
          properties: {
            sheetId: 0,
            title: 'Activities',
          },
        },
      ],
    },
  });

  return response.data;
}
