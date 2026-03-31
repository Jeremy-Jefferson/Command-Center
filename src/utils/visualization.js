/**
 * Data Visualization Utilities
 * Provides chart generation helpers, data transformation, color palette generation,
 * animation utilities, export utilities, and interactive features.
 */

/**
 * Color Palettes
 */
export const colorPalettes = {
  default: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'],
  pastel: ['#93c5fd', '#6ee7b7', '#fcd34d', '#fca5a5', '#c4b5fd', '#f9a8d4'],
  vibrant: ['#2563eb', '#059669', '#d97706', '#dc2626', '#7c3aed', '#db2777'],
  monochrome: ['#1e293b', '#334155', '#475569', '#64748b', '#94a3b8', '#cbd5e1'],
  warm: ['#f97316', '#f59e0b', '#eab308', '#84cc16', '#22c55e', '#14b8a6'],
  cool: ['#06b6d4', '#0ea5e9', '#3b82f6', '#6366f1', '#8b5cf6', '#a855f7'],
};

/**
 * Generate color palette
 * @param {string} baseColor - Base hex color
 * @param {number} count - Number of colors
 * @returns {string[]} Array of colors
 */
export function generatePalette(baseColor, count = 6) {
  const hex = baseColor.replace('#', '');
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);

  const colors = [];
  for (let i = 0; i < count; i++) {
    const factor = 0.5 + (i / count) * 0.5;
    colors.push(
      `rgb(${Math.round(r * factor)}, ${Math.round(g * factor)}, ${Math.round(b * factor)})`
    );
  }
  return colors;
}

/**
 * Get contrasting color (black or white)
 * @param {string} hexColor - Hex color code
 * @returns {string} '#000000' or '#ffffff'
 */
export function getContrastingColor(hexColor) {
  const hex = hexColor.replace('#', '');
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5 ? '#000000' : '#ffffff';
}

/**
 * Data Transformation
 */
export const dataTransform = {
  /**
   * Group data by key
   * @param {Array} data - Data array
   * @param {string} key - Group key
   * @returns {Object} Grouped data
   */
  groupBy(data, key) {
    return data.reduce((groups, item) => {
      const group = item[key];
      groups[group] = groups[group] || [];
      groups[group].push(item);
      return groups;
    }, {});
  },

  /**
   * Aggregate data
   * @param {Array} data - Data array
   * @param {string} key - Aggregation key
   * @param {string} operation - Operation type ('sum', 'avg', 'min', 'max', 'count')
   * @returns {number} Aggregated value
   */
  aggregate(data, key, operation = 'sum') {
    const values = data.map((item) => item[key]).filter((v) => v !== undefined);

    switch (operation) {
      case 'sum':
        return values.reduce((a, b) => a + b, 0);
      case 'avg':
        return values.reduce((a, b) => a + b, 0) / values.length;
      case 'min':
        return Math.min(...values);
      case 'max':
        return Math.max(...values);
      case 'count':
        return values.length;
      default:
        return 0;
    }
  },

  /**
   * Sort data
   * @param {Array} data - Data array
   * @param {string} key - Sort key
   * @param {string} order - Sort order ('asc' or 'desc')
   * @returns {Array} Sorted data
   */
  sort(data, key, order = 'asc') {
    return [...data].sort((a, b) => {
      if (order === 'asc') {
        return a[key] > b[key] ? 1 : -1;
      }
      return a[key] < b[key] ? 1 : -1;
    });
  },

  /**
   * Filter data
   * @param {Array} data - Data array
   * @param {Object} filters - Filter criteria
   * @returns {Array} Filtered data
   */
  filter(data, filters) {
    return data.filter((item) => {
      return Object.entries(filters).every(([key, value]) => {
        if (Array.isArray(value)) {
          return value.includes(item[key]);
        }
        return item[key] === value;
      });
    });
  },

  /**
   * Normalize data to 0-1 range
   * @param {Array} data - Data array
   * @param {string} key - Normalization key
   * @returns {Array} Normalized data
   */
  normalize(data, key) {
    const values = data.map((item) => item[key]);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const range = max - min;

    return data.map((item) => ({
      ...item,
      [`${key}_normalized`]: range === 0 ? 0 : (item[key] - min) / range,
    }));
  },

  /**
   * Calculate moving average
   * @param {Array} data - Data array
   * @param {string} key - Data key
   * @param {number} window - Window size
   * @returns {Array} Data with moving average
   */
  movingAverage(data, key, window = 3) {
    return data.map((item, index) => {
      const start = Math.max(0, index - window + 1);
      const windowData = data.slice(start, index + 1);
      const avg = windowData.reduce((sum, d) => sum + d[key], 0) / windowData.length;
      return { ...item, [`${key}_ma`]: avg };
    });
  },
};

/**
 * Chart Helpers
 */
export const chartHelpers = {
  /**
   * Calculate chart dimensions
   * @param {Object} container - Container element
   * @param {Object} margins - Chart margins
   * @returns {Object} Chart dimensions
   */
  calculateDimensions(container, margins = { top: 20, right: 20, bottom: 30, left: 40 }) {
    const width = container.clientWidth;
    const height = container.clientHeight;
    return {
      width,
      height,
      innerWidth: width - margins.left - margins.right,
      innerHeight: height - margins.top - margins.bottom,
      margins,
    };
  },

  /**
   * Generate axis ticks
   * @param {number} min - Minimum value
   * @param {number} max - Maximum value
   * @param {number} count - Number of ticks
   * @returns {number[]} Array of tick values
   */
  generateTicks(min, max, count = 5) {
    const step = (max - min) / (count - 1);
    return Array.from({ length: count }, (_, i) => min + step * i);
  },

  /**
   * Format number for display
   * @param {number} value - Number to format
   * @param {string} format - Format type ('number', 'currency', 'percent')
   * @returns {string} Formatted string
   */
  formatValue(value, format = 'number') {
    switch (format) {
      case 'currency':
        return new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD',
        }).format(value);
      case 'percent':
        return `${(value * 100).toFixed(1)}%`;
      case 'number':
      default:
        return new Intl.NumberFormat('en-US').format(value);
    }
  },

  /**
   * Create gradient
   * @param {CanvasRenderingContext2D} ctx - Canvas context
   * @param {string} color1 - Start color
   * @param {string} color2 - End color
   * @param {number} height - Gradient height
   * @returns {CanvasGradient} Gradient object
   */
  createGradient(ctx, color1, color2, height) {
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, color1);
    gradient.addColorStop(1, color2);
    return gradient;
  },
};

/**
 * Animation Utilities
 */
export const animations = {
  /**
   * Animate value change
   * @param {number} from - Start value
   * @param {number} to - End value
   * @param {number} duration - Animation duration in ms
   * @param {Function} callback - Callback function
   * @returns {Function} Cancel function
   */
  animateValue(from, to, duration, callback) {
    const start = performance.now();
    const change = to - from;

    function animate(currentTime) {
      const elapsed = currentTime - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutCubic(progress);
      const current = from + change * eased;

      callback(current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    }

    requestAnimationFrame(animate);

    return () => {
      // Cancel animation
    };
  },

  /**
   * Animate number counter
   * @param {HTMLElement} element - Target element
   * @param {number} target - Target value
   * @param {number} duration - Animation duration
   */
  animateCounter(element, target, duration = 1000) {
    const start = parseInt(element.textContent) || 0;
    this.animateValue(start, target, duration, (value) => {
      element.textContent = Math.round(value);
    });
  },
};

/**
 * Easing functions
 */
function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

export function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Export Utilities
 */
export const exportChart = {
  /**
   * Export chart as PNG
   * @param {HTMLCanvasElement} canvas - Canvas element
   * @param {string} filename - Export filename
   */
  toPNG(canvas, filename = 'chart.png') {
    const link = document.createElement('a');
    link.download = filename;
    link.href = canvas.toDataURL('image/png');
    link.click();
  },

  /**
   * Export chart as SVG
   * @param {SVGElement} svg - SVG element
   * @param {string} filename - Export filename
   */
  toSVG(svg, filename = 'chart.svg') {
    const serializer = new XMLSerializer();
    const svgStr = serializer.serializeToString(svg);
    const blob = new Blob([svgStr], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.download = filename;
    link.href = url;
    link.click();

    URL.revokeObjectURL(url);
  },

  /**
   * Export data as CSV
   * @param {Array} data - Data array
   * @param {string} filename - Export filename
   */
  toCSV(data, filename = 'data.csv') {
    if (data.length === 0) return;

    const headers = Object.keys(data[0]);
    const csv = [
      headers.join(','),
      ...data.map((row) => headers.map((h) => row[h]).join(',')),
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.download = filename;
    link.href = url;
    link.click();

    URL.revokeObjectURL(url);
  },
};

/**
 * Interactive Features
 */
export const interactive = {
  /**
   * Create tooltip
   * @param {Object} data - Tooltip data
   * @returns {HTMLElement} Tooltip element
   */
  createTooltip(data) {
    const tooltip = document.createElement('div');
    tooltip.className = 'chart-tooltip';
    tooltip.innerHTML = `
      <div class="tooltip-title">${data.title}</div>
      <div class="tooltip-value">${data.value}</div>
    `;
    return tooltip;
  },

  /**
   * Handle chart click
   * @param {Event} event - Click event
   * @param {Function} callback - Callback function
   */
  onClick(event, callback) {
    const rect = event.target.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    callback({ x, y, event });
  },

  /**
   * Handle chart hover
   * @param {Event} event - Mouse move event
   * @param {Function} callback - Callback function
   */
  onHover(event, callback) {
    const rect = event.target.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    callback({ x, y, event });
  },
};

/**
 * Responsive Charts
 */
export const responsive = {
  /**
   * Get responsive chart config
   * @param {number} width - Container width
   * @returns {Object} Chart configuration
   */
  getConfig(width) {
    if (width < 480) {
      return {
        fontSize: 10,
        padding: 10,
        showLegend: false,
        showGrid: false,
      };
    } else if (width < 768) {
      return {
        fontSize: 12,
        padding: 15,
        showLegend: true,
        showGrid: true,
      };
    } else {
      return {
        fontSize: 14,
        padding: 20,
        showLegend: true,
        showGrid: true,
      };
    }
  },

  /**
   * Resize chart
   * @param {HTMLElement} container - Container element
   * @param {Function} drawFunction - Chart draw function
   */
  resize(container, drawFunction) {
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width } = entry.contentRect;
        drawFunction(width);
      }
    });

    observer.observe(container);
    return () => observer.disconnect();
  },
};

export default {
  colorPalettes,
  generatePalette,
  getContrastingColor,
  dataTransform,
  chartHelpers,
  animations,
  exportChart,
  interactive,
  responsive,
};
