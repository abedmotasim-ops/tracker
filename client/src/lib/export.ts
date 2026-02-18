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

export function exportToExcel(activities: ActivityData[], filename: string = 'activities.xlsx') {
  const data = activities.map((activity) => ({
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
  }));

  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'النشاطات');

  // Set column widths
  worksheet['!cols'] = [
    { wch: 15 },
    { wch: 15 },
    { wch: 20 },
    { wch: 15 },
    { wch: 15 },
    { wch: 15 },
    { wch: 15 },
    { wch: 15 },
    { wch: 20 },
    { wch: 25 },
  ];

  XLSX.writeFile(workbook, filename);
}

export function exportToPDF(activities: ActivityData[], filename: string = 'activities.pdf') {
  const htmlContent = `
    <html dir="rtl">
      <head>
        <meta charset="UTF-8">
        <style>
          body { font-family: Arial, sans-serif; direction: rtl; }
          h1 { text-align: center; color: #333; }
          table { width: 100%; border-collapse: collapse; margin-top: 20px; }
          th, td { border: 1px solid #ddd; padding: 12px; text-align: right; }
          th { background-color: #4CAF50; color: white; }
          tr:nth-child(even) { background-color: #f2f2f2; }
          .summary { margin-top: 20px; padding: 10px; background-color: #e8f5e9; border-radius: 5px; }
        </style>
      </head>
      <body>
        <h1>تقرير النشاطات</h1>
        <div class="summary">
          <p><strong>إجمالي النشاطات:</strong> ${activities.length}</p>
          <p><strong>إجمالي المستفيدين:</strong> ${activities.reduce((sum, a) => sum + a.beneficiaries, 0)}</p>
          <p><strong>إجمالي القيمة:</strong> ${activities.reduce((sum, a) => sum + a.amount, 0) / 100}</p>
        </div>
        <table>
          <thead>
            <tr>
              <th>نوع النشاط</th>
              <th>التاريخ</th>
              <th>الموقع</th>
              <th>عدد المستفيدين</th>
              <th>القيمة المالية</th>
              <th>الكمية</th>
              <th>الملاحظات</th>
            </tr>
          </thead>
          <tbody>
            ${activities
              .map(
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
              .join('')}
          </tbody>
        </table>
      </body>
    </html>
  `;

  const element = document.createElement('div');
  element.innerHTML = htmlContent;

  const opt = {
    margin: 10,
    filename: filename,
    image: { type: 'png' as const, quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { orientation: 'landscape', unit: 'mm', format: 'a4' },
  };

  (html2pdf() as any).set(opt).from(element).save();
}
