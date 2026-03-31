/**
 * CI/CD Utilities
 * Provides build automation, deployment utilities, environment management,
 * version management, release notes generation, health checks, and monitoring.
 */

const BUILD_INFO_KEY = 'build_info';
const DEPLOYMENT_KEY = 'deployment_status';

/**
 * Build Information
 */
export const build = {
  /**
   * Get build information
   * @returns {Object} Build info
   */
  getInfo() {
    return {
      version: import.meta.env.VITE_APP_VERSION || '1.0.0',
      buildTime: import.meta.env.VITE_BUILD_TIME || new Date().toISOString(),
      commitHash: import.meta.env.VITE_COMMIT_HASH || 'unknown',
      branch: import.meta.env.VITE_BRANCH || 'main',
      environment: import.meta.env.MODE || 'development',
    };
  },

  /**
   * Check if production build
   * @returns {boolean} True if production
   */
  isProduction() {
    return import.meta.env.PROD;
  },

  /**
   * Check if development build
   * @returns {boolean} True if development
   */
  isDevelopment() {
    return import.meta.env.DEV;
  },

  /**
   * Get environment variable
   * @param {string} key - Variable name
   * @param {any} defaultValue - Default value
   * @returns {any} Variable value
   */
  env(key, defaultValue = null) {
    return import.meta.env[key] || defaultValue;
  },
};

/**
 * Deployment Management
 */
export const deployment = {
  /**
   * Get deployment status
   * @returns {Object} Deployment status
   */
  getStatus() {
    try {
      const status = localStorage.getItem(DEPLOYMENT_KEY);
      return status ? JSON.parse(status) : { status: 'idle', timestamp: null };
    } catch {
      return { status: 'idle', timestamp: null };
    }
  },

  /**
   * Set deployment status
   * @param {Object} status - Deployment status
   */
  setStatus(status) {
    localStorage.setItem(DEPLOYMENT_KEY, JSON.stringify({
      ...status,
      timestamp: new Date().toISOString(),
    }));
  },

  /**
   * Start deployment
   */
  start() {
    this.setStatus({ status: 'deploying', progress: 0 });
  },

  /**
   * Update deployment progress
   * @param {number} progress - Progress percentage
   */
  updateProgress(progress) {
    const status = this.getStatus();
    this.setStatus({ ...status, progress });
  },

  /**
   * Complete deployment
   */
  complete() {
    this.setStatus({ status: 'completed', progress: 100 });
  },

  /**
   * Fail deployment
   * @param {string} error - Error message
   */
  fail(error) {
    const status = this.getStatus();
    this.setStatus({ ...status, status: 'failed', error });
  },

  /**
   * Rollback deployment
   */
  rollback() {
    this.setStatus({ status: 'rolling_back' });
  },
};

/**
 * Version Management
 */
export const version = {
  /**
   * Parse version string
   * @param {string} versionStr - Version string (e.g., "1.2.3")
   * @returns {Object} Parsed version
   */
  parse(versionStr) {
    const [major, minor, patch] = versionStr.split('.').map(Number);
    return { major, minor, patch };
  },

  /**
   * Compare versions
   * @param {string} v1 - First version
   * @param {string} v2 - Second version
   * @returns {number} -1 if v1 < v2, 0 if equal, 1 if v1 > v2
   */
  compare(v1, v2) {
    const parsed1 = this.parse(v1);
    const parsed2 = this.parse(v2);

    if (parsed1.major !== parsed2.major) {
      return parsed1.major > parsed2.major ? 1 : -1;
    }
    if (parsed1.minor !== parsed2.minor) {
      return parsed1.minor > parsed2.minor ? 1 : -1;
    }
    if (parsed1.patch !== parsed2.patch) {
      return parsed1.patch > parsed2.patch ? 1 : -1;
    }
    return 0;
  },

  /**
   * Increment version
   * @param {string} versionStr - Version string
   * @param {string} type - Increment type ('major', 'minor', 'patch')
   * @returns {string} Incremented version
   */
  increment(versionStr, type = 'patch') {
    const parsed = this.parse(versionStr);
    switch (type) {
      case 'major':
        return `${parsed.major + 1}.0.0`;
      case 'minor':
        return `${parsed.major}.${parsed.minor + 1}.0`;
      case 'patch':
        return `${parsed.major}.${parsed.minor}.${parsed.patch + 1}`;
      default:
        return versionStr;
    }
  },

  /**
   * Check if version is valid
   * @param {string} versionStr - Version string
   * @returns {boolean} True if valid
   */
  isValid(versionStr) {
    return /^\d+\.\d+\.\d+$/.test(versionStr);
  },
};

/**
 * Release Notes Generation
 */
export const releaseNotes = {
  /**
   * Generate release notes from commits
   * @param {Array} commits - Array of commit objects
   * @returns {string} Formatted release notes
   */
  generate(commits) {
    const features = [];
    const fixes = [];
    const other = [];

    commits.forEach((commit) => {
      const message = commit.message || commit;
      if (message.startsWith('feat:') || message.startsWith('feature:')) {
        features.push(message.replace(/^(feat|feature):\s*/, ''));
      } else if (message.startsWith('fix:')) {
        fixes.push(message.replace(/^fix:\s*/, ''));
      } else {
        other.push(message);
      }
    });

    let notes = '# Release Notes\n\n';

    if (features.length > 0) {
      notes += '## 🚀 Features\n\n';
      features.forEach((f) => (notes += `- ${f}\n`));
      notes += '\n';
    }

    if (fixes.length > 0) {
      notes += '## 🐛 Bug Fixes\n\n';
      fixes.forEach((f) => (notes += `- ${f}\n`));
      notes += '\n';
    }

    if (other.length > 0) {
      notes += '## 📝 Other Changes\n\n';
      other.forEach((o) => (notes += `- ${o}\n`));
      notes += '\n';
    }

    return notes;
  },

  /**
   * Format release notes for display
   * @param {string} notes - Raw release notes
   * @returns {string} HTML formatted notes
   */
  formatHTML(notes) {
    return notes
      .replace(/^# (.+)$/gm, '<h1>$1</h1>')
      .replace(/^## (.+)$/gm, '<h2>$1</h2>')
      .replace(/^- (.+)$/gm, '<li>$1</li>')
      .replace(/\n\n/g, '<br><br>');
  },
};

/**
 * Health Checks
 */
export const health = {
  /**
   * Check application health
   * @returns {Promise<Object>} Health status
   */
  async check() {
    const checks = {
      status: 'healthy',
      timestamp: new Date().toISOString(),
      checks: {},
    };

    // Check API connectivity
    try {
      const response = await fetch('/api/health', { method: 'GET' });
      checks.checks.api = {
        status: response.ok ? 'healthy' : 'unhealthy',
        responseTime: response.headers.get('X-Response-Time'),
      };
    } catch (error) {
      checks.checks.api = { status: 'unhealthy', error: error.message };
      checks.status = 'degraded';
    }

    // Check local storage
    try {
      localStorage.setItem('health_check', 'test');
      localStorage.removeItem('health_check');
      checks.checks.localStorage = { status: 'healthy' };
    } catch (error) {
      checks.checks.localStorage = { status: 'unhealthy', error: error.message };
      checks.status = 'degraded';
    }

    // Check IndexedDB
    try {
      indexedDB.open('health_check');
      checks.checks.indexedDB = { status: 'healthy' };
    } catch (error) {
      checks.checks.indexedDB = { status: 'unhealthy', error: error.message };
      checks.status = 'degraded';
    }

    return checks;
  },

  /**
   * Check if application is healthy
   * @returns {Promise<boolean>} True if healthy
   */
  async isHealthy() {
    const { status } = await this.check();
    return status === 'healthy';
  },
};

/**
 * Monitoring
 */
export const monitoring = {
  /**
   * Track error
   * @param {Error} error - Error object
   * @param {Object} context - Error context
   */
  trackError(error, context = {}) {
    console.error('Error tracked:', error, context);
    // In production, send to error tracking service
    // Example: Sentry.captureException(error, { extra: context });
  },

  /**
   * Track event
   * @param {string} eventName - Event name
   * @param {Object} properties - Event properties
   */
  trackEvent(eventName, properties = {}) {
    console.log('Event tracked:', eventName, properties);
    // In production, send to analytics service
    // Example: analytics.track(eventName, properties);
  },

  /**
   * Track performance
   * @param {string} metric - Metric name
   * @param {number} value - Metric value
   */
  trackPerformance(metric, value) {
    console.log('Performance tracked:', metric, value);
    // In production, send to monitoring service
    // Example: performance.mark(metric, value);
  },

  /**
   * Start performance measurement
   * @param {string} name - Measurement name
   * @returns {Function} Stop function
   */
  startMeasurement(name) {
    const start = performance.now();
    return () => {
      const duration = performance.now() - start;
      this.trackPerformance(name, duration);
      return duration;
    };
  },
};

/**
 * Environment Configuration
 */
export const env = {
  /**
   * Get all environment variables
   * @returns {Object} Environment variables
   */
  getAll() {
    return { ...import.meta.env };
  },

  /**
   * Check if feature is enabled
   * @param {string} feature - Feature name
   * @returns {boolean} True if enabled
   */
  isFeatureEnabled(feature) {
    const key = `VITE_FEATURE_${feature.toUpperCase()}`;
    return import.meta.env[key] === 'true';
  },

  /**
   * Get API URL
   * @returns {string} API URL
   */
  getApiUrl() {
    return import.meta.env.VITE_API_URL || '/api';
  },

  /**
   * Get app version
   * @returns {string} App version
   */
  getVersion() {
    return import.meta.env.VITE_APP_VERSION || '1.0.0';
  },
};

export default {
  build,
  deployment,
  version,
  releaseNotes,
  health,
  monitoring,
  env,
};
