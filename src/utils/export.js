/**
 * Export Utilities
 * Provides CSV export/import, JSON export/import, PDF generation,
 * Excel export, data formatting, batch processing, and template support.
 */

/**
 * CSV Export/Import
 */
export const csv = {
  /**
   * Export data to CSV
   * @param {Array} data - Data array
   * @param {string} filename - Export filename
   * @param {Array} columns - Column definitions
   */
  export(data, filename = 'export.csv', columns = null) {
    if (!data || data.length === 0) return;

    const headers = columns || Object.keys(data[0]);
    const csvContent = [
      headers.join(','),
      ...data.map((row) =>
        headers
          .map((header) => {
            const value = row[header];
            const stringValue = value === null || value === undefined ? '' : String(value);
            // Escape quotes and wrap in quotes if contains comma, quote, or newline
            if (stringValue.includes(',') || stringValue.includes('"') || stringValue.includes('\n')) {
              return `"${stringValue.replace(/"/g, '""')}"`;
            }
            return stringValue;
          })
          .join(',')
      ),
    ].join('\n');

    this.download(csvContent, filename, 'text/csv;charset=utf-8;');
  },

  /**
   * Import CSV data
   * @param {File} file - CSV file
   * @returns {Promise<Array>} Parsed data
   */
  import(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const text = e.target.result;
          const lines = text.split('\n').filter((line) => line.trim());
          const headers = this.parseCSVLine(lines[0]);
          const data = lines.slice(1).map((line) => {
            const values = this.parseCSVLine(line);
            const row = {};
            headers.forEach((header, index) => {
              row[header] = values[index] || '';
            });
            return row;
          });
          resolve(data);
        } catch (error) {
          reject(error);
        }
      };
      reader.onerror = reject;
      reader.readAsText(file);
    });
  },

  /**
   * Parse CSV line
   * @param {string} line - CSV line
   * @returns {Array} Parsed values
   */
  parseCSVLine(line) {
    const values = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      const nextChar = line[i + 1];

      if (char === '"') {
        if (inQuotes && nextChar === '"') {
          current += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (char === ',' && !inQuotes) {
        values.push(current.trim());
        current = '';
      } else {
        current += char;
      }
    }

    values.push(current.trim());
    return values;
  },

  /**
   * Download content as file
   * @param {string} content - File content
   * @param {string} filename - File name
   * @param {string} mimeType - MIME type
   */
  download(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  },
};

/**
 * JSON Export/Import
 */
export const json = {
  /**
   * Export data to JSON
   * @param {any} data - Data to export
   * @param {string} filename - Export filename
   */
  export(data, filename = 'export.json') {
    const jsonContent = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonContent], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  },

  /**
   * Import JSON data
   * @param {File} file - JSON file
   * @returns {Promise<any>} Parsed data
   */
  import(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result);
          resolve(data);
        } catch (error) {
          reject(error);
        }
      };
      reader.onerror = reject;
      reader.readAsText(file);
    });
  },

  /**
   * Pretty print JSON
   * @param {any} data - Data to format
   * @returns {string} Formatted JSON
   */
  prettyPrint(data) {
    return JSON.stringify(data, null, 2);
  },
};

/**
 * PDF Generation
 */
export const pdf = {
  /**
   * Generate PDF from HTML
   * @param {HTMLElement} element - HTML element
   * @param {string} filename - PDF filename
   * @param {Object} options - PDF options
   */
  async fromHTML(element, filename = 'document.pdf', options = {}) {
    const { jsPDF } = await import('jspdf');
    const html2canvas = (await import('html2canvas')).default;

    const canvas = await html2canvas(element, {
      scale: options.scale || 2,
      useCORS: true,
      logging: false,
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: options.orientation || 'portrait',
      unit: 'mm',
      format: options.format || 'a4',
    });

    const imgWidth = pdf.internal.pageSize.getWidth();
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
    pdf.save(filename);
  },

  /**
   * Generate PDF from data
   * @param {Array} data - Data array
   * @param {string} filename - PDF filename
   * @param {Object} options - PDF options
   */
  async fromData(data, filename = 'report.pdf', options = {}) {
    const { jsPDF } = await import('jspdf');
    const doc = new jsPDF();

    const { title, headers, fontSize = 10 } = options;

    if (title) {
      doc.setFontSize(16);
      doc.text(title, 14, 20);
    }

    if (headers && data.length > 0) {
      doc.setFontSize(fontSize);
      let y = title ? 30 : 20;

      // Draw headers
      headers.forEach((header, index) => {
        doc.text(header, 14 + index * 40, y);
      });

      y += 10;

      // Draw data
      data.forEach((row) => {
        headers.forEach((header, index) => {
          doc.text(String(row[header] || ''), 14 + index * 40, y);
        });
        y += 10;

        if (y > 280) {
          doc.addPage();
          y = 20;
        }
      });
    }

    doc.save(filename);
  },
};

/**
 * Excel Export
 */
export const excel = {
  /**
   * Export data to Excel
   * @param {Array} data - Data array
   * @param {string} filename - Excel filename
   * @param {Object} options - Export options
   */
  async export(data, filename = 'export.xlsx', options = {}) {
    const XLSX = await import('xlsx');

    const { sheetName = 'Sheet1', headers = null } = options;

    const worksheet = XLSX.utils.json_to_sheet(data, { header: headers });
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);

    XLSX.writeFile(workbook, filename);
  },

  /**
   * Import Excel data
   * @param {File} file - Excel file
   * @returns {Promise<Array>} Parsed data
   */
  async import(file) {
    const XLSX = await import('xlsx');

    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = new Uint8Array(e.target.result);
          const workbook = XLSX.read(data, { type: 'array' });
          const sheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[sheetName];
          const jsonData = XLSX.utils.sheet_to_json(worksheet);
          resolve(jsonData);
        } catch (error) {
          reject(error);
        }
      };
      reader.onerror = reject;
      reader.readAsArrayBuffer(file);
    });
  },
};

/**
 * Data Formatting
 */
export const formatting = {
  /**
   * Format data for export
   * @param {Array} data - Raw data
   * @param {Object} formatters - Formatters object
   * @returns {Array} Formatted data
   */
  format(data, formatters) {
    return data.map((row) => {
      const formatted = { ...row };
      Object.entries(formatters).forEach(([key, formatter]) => {
        if (formatted[key] !== undefined) {
          formatted[key] = formatter(formatted[key]);
        }
      });
      return formatted;
    });
  },

  /**
   * Format date
   * @param {Date|string} date - Date to format
   * @param {string} format - Date format
   * @returns {string} Formatted date
   */
  formatDate(date, format = 'YYYY-MM-DD') {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const hours = String(d.getHours()).padStart(2, '0');
    const minutes = String(d.getMinutes()).padStart(2, '0');
    const seconds = String(d.getSeconds()).padStart(2, '0');

    return format
      .replace('YYYY', year)
      .replace('MM', month)
      .replace('DD', day)
      .replace('HH', hours)
      .replace('mm', minutes)
      .replace('ss', seconds);
  },

  /**
   * Format currency
   * @param {number} value - Value to format
   * @param {string} currency - Currency code
   * @returns {string} Formatted currency
   */
  formatCurrency(value, currency = 'USD') {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
    }).format(value);
  },

  /**
   * Format number
   * @param {number} value - Value to format
   * @param {number} decimals - Decimal places
   * @returns {string} Formatted number
   */
  formatNumber(value, decimals = 2) {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(value);
  },
};

/**
 * Batch Processing
 */
export const batch = {
  /**
   * Process data in batches
   * @param {Array} data - Data array
   * @param {Function} processor - Processing function
   * @param {number} batchSize - Batch size
   * @returns {Promise<Array>} Processed data
   */
  async process(data, processor, batchSize = 100) {
    const results = [];

    for (let i = 0; i < data.length; i += batchSize) {
      const batch = data.slice(i, i + batchSize);
      const batchResults = await processor(batch);
      results.push(...batchResults);
    }

    return results;
  },

  /**
   * Export data in batches
   * @param {Array} data - Data array
   * @param {Function} exportFn - Export function
   * @param {number} batchSize - Batch size
   */
  async export(data, exportFn, batchSize = 1000) {
    for (let i = 0; i < data.length; i += batchSize) {
      const batch = data.slice(i, i + batchSize);
      const filename = `export_${Math.floor(i / batchSize) + 1}.csv`;
      exportFn(batch, filename);
    }
  },
};

/**
 * Template Support
 */
export const templates = {
  /**
   * Apply template to data
   * @param {string} template - Template string
   * @param {Object} data - Data object
   * @returns {string} Processed template
   */
  apply(template, data) {
    return template.replace(/\{\{(\w+)\}\}/g, (match, key) => {
      return data[key] !== undefined ? data[key] : match;
    });
  },

  /**
   * Create CSV template
   * @param {Array} headers - Column headers
   * @returns {string} CSV template
   */
  createCSVTemplate(headers) {
    return headers.join(',');
  },

  /**
   * Create JSON template
   * @param {Object} schema - JSON schema
   * @returns {Object} JSON template
   */
  createJSONTemplate(schema) {
    const template = {};
    Object.entries(schema).forEach(([key, type]) => {
      switch (type) {
        case 'string':
          template[key] = '';
          break;
        case 'number':
          template[key] = 0;
          break;
        case 'boolean':
          template[key] = false;
          break;
        case 'array':
          template[key] = [];
          break;
        case 'object':
          template[key] = {};
          break;
        default:
          template[key] = null;
      }
    });
    return template;
  },
};

export default {
  csv,
  json,
  pdf,
  excel,
  formatting,
  batch,
  templates,
};
