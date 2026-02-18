import * as XLSX from 'xlsx';
import html2pdf from 'html2pdf.js';

export interface ActivityData {
  id: number;
  type: string;
  date: string;
  location: string;
  beneficiaries: number;
  amount: number;
  currency: string;
  description?: string;
  quantity?: string;
  startTime?: string;
  endTime?: string;
  teamMembers?: string;
}

export function exportToExcel(data: any[], filename: string = 'activities.xlsx') {
  // Check if data is ActivityData[] or custom report data
  const isActivityData = data.length > 0 && 'id' in data[0];
  
  const processedData = isActivityData
    ? (data as ActivityData[]).map((activity) => ({
        'نوع النشاط': activity.type,
        'التاريخ': new Date(activity.date).toLocaleDateString('ar-SA'),
        'الموقع': activity.location,
        'عدد المستفيدين': activity.beneficiaries,
        'القيمة المالية': `${activity.amount / 100} ${activity.currency}`,
        'الكمية': activity.quantity || '-',
        'وقت البداية': activity.startTime || '-',
        'وقت النهاية': activity.endTime || '-',
        'أعضاء الفريق': activity.teamMembers || '-',
        'الملاحظات': activity.description || '-',
      }))
    : data;

  const worksheet = XLSX.utils.json_to_sheet(processedData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'التقرير');

  // Set column widths
  worksheet['!cols'] = Array(Object.keys(processedData[0] || {}).length).fill({ wch: 20 });

  XLSX.writeFile(workbook, `${filename}.xlsx`);
}

export function exportToPDF(data: any[], filename: string = 'report.pdf') {
  // Check if data is ActivityData[] or custom report data
  const isActivityData = data.length > 0 && 'id' in data[0];
  
  const tableHeaders = isActivityData
    ? ['نوع النشاط', 'التاريخ', 'الموقع', 'عدد المستفيدين', 'القيمة المالية', 'الكمية', 'الملاحظات']
    : Object.keys(data[0] || {});

  const tableRows = isActivityData
    ? (data as ActivityData[]).map(
        (activity) => `
        <tr>
          <td>${activity.type}</td>
          <td>${new Date(activity.date).toLocaleDateString('ar-SA')}</td>
          <td>${activity.location}</td>
          <td>${activity.beneficiaries}</td>
          <td>${activity.amount / 100} ${activity.currency}</td>
          <td>${activity.quantity || '-'}</td>
          <td>${activity.description || '-'}</td>
        </tr>
      `
      )
    : data.map(
        (row) => `
        <tr>
          ${tableHeaders.map((header) => `<td>${row[header] || '-'}</td>`).join('')}
        </tr>
      `
      );

  const htmlContent = `
    <html dir="rtl">
      <head>
        <meta charset="UTF-8">
        <style>
          body { font-family: Arial, sans-serif; direction: rtl; }
          h1 { text-align: center; color: #333; }
          table { width: 100%; border-collapse: collapse; margin-top: 20px; font-size: 12px; }
          th, td { border: 1px solid #ddd; padding: 10px; text-align: right; }
          th { background-color: #4CAF50; color: white; }
          tr:nth-child(even) { background-color: #f2f2f2; }
          .summary { margin-top: 20px; padding: 10px; background-color: #e8f5e9; border-radius: 5px; }
        </style>
      </head>
      <body>
        <h1>التقرير</h1>
        <div class="summary">
          <p><strong>عدد السجلات:</strong> ${data.length}</p>
        </div>
        <table>
          <thead>
            <tr>
              ${tableHeaders.map((header) => `<th>${header}</th>`).join('')}
            </tr>
          </thead>
          <tbody>
            ${tableRows.join('')}
          </tbody>
        </table>
      </body>
    </html>
  `;

  const element = document.createElement('div');
  element.innerHTML = htmlContent;

  const opt = {
    margin: 10,
    filename: `${filename}.pdf`,
    image: { type: 'png' as const, quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { orientation: 'landscape', unit: 'mm', format: 'a4' },
  };

  (html2pdf() as any).set(opt).from(element).save();
}
