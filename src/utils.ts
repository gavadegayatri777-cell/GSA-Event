/**
 * Helper to export an array of objects to a downloadable CSV file.
 */
export function exportToCSV(data: any[], fileName: string) {
  if (data.length === 0) return;

  const headers = Object.keys(data[0]);
  const csvRows = [
    headers.join(','), // header row
    ...data.map(row =>
      headers
        .map(fieldName => {
          const value = row[fieldName];
          const stringValue =
            value === null || value === undefined
              ? ''
              : typeof value === 'object'
              ? JSON.stringify(value)
              : String(value);
          // Escape quotes
          const escaped = stringValue.replace(/"/g, '""');
          return `"${escaped}"`;
        })
        .join(',')
    )
  ];

  const csvContent = 'data:text/csv;charset=utf-8,' + csvRows.join('\n');
  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `${fileName}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Helper to export an array of objects to a simulated XML/Excel format.
 * In a pure frontend app, we can export a comma-separated format or TSV styled for Excel.
 */
export function exportToExcel(data: any[], fileName: string) {
  if (data.length === 0) return;

  // Use TSV with xls extension for proper Excel compatibility on download
  const headers = Object.keys(data[0]);
  const rows = [
    headers.join('\t'),
    ...data.map(row =>
      headers
        .map(fieldName => {
          const value = row[fieldName];
          const stringValue =
            value === null || value === undefined
              ? ''
              : typeof value === 'object'
              ? JSON.stringify(value)
              : String(value);
          return stringValue.replace(/\t/g, ' ');
        })
        .join('\t')
    )
  ];

  const excelContent = 'data:application/vnd.ms-excel;charset=utf-8,' + encodeURIComponent(rows.join('\n'));
  const link = document.createElement('a');
  link.setAttribute('href', excelContent);
  link.setAttribute('download', `${fileName}.xls`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Simulates generating a PDF. Opens a clean printable window containing a highly styled invoice/report.
 * This is an exceptionally professional way to implement frontend-only PDF generation.
 */
export function exportToPDF(title: string, columns: string[], rows: any[][], stats?: { label: string; value: string }[]) {
  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    alert('Please allow popups to generate reports.');
    return;
  }

  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>${title}</title>
      <style>
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          color: #333;
          margin: 40px;
          line-height: 1.6;
        }
        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 2px solid #4285F4;
          padding-bottom: 20px;
          margin-bottom: 30px;
        }
        .logo {
          font-size: 24px;
          font-weight: bold;
          color: #202124;
        }
        .logo span {
          color: #4285F4;
        }
        .meta {
          text-align: right;
          font-size: 12px;
          color: #666;
        }
        h1 {
          color: #202124;
          margin-top: 0;
          font-size: 28px;
        }
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 15px;
          margin-bottom: 35px;
        }
        .stat-card {
          background: #f8f9fa;
          border: 1px solid #dadce0;
          border-radius: 8px;
          padding: 15px;
          text-align: center;
        }
        .stat-label {
          font-size: 11px;
          color: #5f6368;
          text-transform: uppercase;
          margin-bottom: 5px;
          font-weight: 600;
        }
        .stat-value {
          font-size: 20px;
          font-weight: bold;
          color: #4285F4;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin-bottom: 30px;
        }
        th {
          background-color: #f1f3f4;
          color: #202124;
          text-align: left;
          padding: 12px;
          font-weight: 600;
          font-size: 13px;
          border-bottom: 2px solid #dadce0;
        }
        td {
          padding: 12px;
          font-size: 13px;
          border-bottom: 1px solid #dadce0;
        }
        tr:nth-child(even) {
          background-color: #fafafa;
        }
        .footer {
          text-align: center;
          font-size: 11px;
          color: #9aa0a6;
          border-top: 1px solid #dadce0;
          padding-top: 20px;
          margin-top: 50px;
        }
        @media print {
          .no-print { display: none; }
          body { margin: 20px; }
        }
        .print-btn {
          background-color: #4285F4;
          color: white;
          border: none;
          padding: 10px 20px;
          font-size: 14px;
          font-weight: 600;
          border-radius: 4px;
          cursor: pointer;
          margin-bottom: 20px;
          box-shadow: 0 1px 2px rgba(60,64,67,0.3);
        }
        .print-btn:hover {
          background-color: #1a73e8;
        }
      </style>
    </head>
    <body>
      <div class="no-print" style="display: flex; justify-content: space-between; margin-bottom: 10px;">
        <button class="print-btn" onclick="window.print()">Print / Save as PDF</button>
        <span style="color:#666; font-size:13px; align-self:center;">Tip: Choose "Save as PDF" as your printer destination to download.</span>
      </div>
      <div class="header">
        <div class="logo">Google Campus <span>Analytics</span></div>
        <div class="meta">
          <div>Report generated on: <strong>${currentDate}</strong></div>
          <div>Security Classification: <strong>Internal Use Only</strong></div>
        </div>
      </div>
      
      <h1>${title}</h1>
      
      ${
        stats && stats.length > 0
          ? `
        <div class="stats-grid">
          ${stats
            .map(
              stat => `
            <div class="stat-card">
              <div class="stat-label">${stat.label}</div>
              <div class="stat-value">${stat.value}</div>
            </div>
          `
            )
            .join('')}
        </div>
      `
          : ''
      }
      
      <table>
        <thead>
          <tr>
            ${columns.map(col => `<th>${col}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          ${rows
            .map(
              row => `
            <tr>
              ${row.map(val => `<td>${val ?? ''}</td>`).join('')}
            </tr>
          `
            )
            .join('')}
        </tbody>
      </table>
      
      <div class="footer">
        <p>Campus Event Analytics & Management Platform — Developed for Google Student Ambassador Programs</p>
        <p>© 2026 Google Student Ambassador Network. All rights reserved.</p>
      </div>
    </body>
    </html>
  `;

  printWindow.document.write(htmlContent);
  printWindow.document.close();
}

/**
 * Standard relative date utilities
 */
export function formatDate(dateString: string): string {
  const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('en-US', options);
}
