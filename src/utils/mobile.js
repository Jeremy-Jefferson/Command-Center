/**
 * Mobile Utilities
 * Provides touch gesture handling, mobile detection, viewport management,
 * safe area handling, mobile navigation, haptic feedback, and orientation detection.
 */

/**
 * Mobile Detection
 */
export const detection = {
  /**
   * Check if mobile device
   * @returns {boolean} True if mobile
   */
  isMobile() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  },

  /**
   * Check if tablet
   * @returns {boolean} True if tablet
   */
  isTablet() {
    return /iPad|Android/i.test(navigator.userAgent) && !this.isMobile();
  },

  /**
   * Check if iOS
   * @returns {boolean} True if iOS
   */
  isIOS() {
    return /iPad|iPhone|iPod/.test(navigator.userAgent);
  },

  /**
   * Check if Android
   * @returns {boolean} True if Android
   */
  isAndroid() {
    return /Android/.test(navigator.userAgent);
  },

  /**
   * Check if touch device
   * @returns {boolean} True if touch
   */
  isTouchDevice() {
    return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  },

  /**
   * Get device type
   * @returns {string} Device type
   */
  getDeviceType() {
    if (this.isMobile()) return 'mobile';
    if (this.isTablet()) return 'tablet';
    return 'desktop';
  },
};

/**
 * Touch Gesture Handling
 */
export const gestures = {
  /**
   * Handle tap
   * @param {HTMLElement} element - Target element
   * @param {Function} callback - Callback function
   */
  tap(element, callback) {
    let startTime = 0;
    let startX = 0;
    let startY = 0;

    const handleTouchStart = (e) => {
      startTime = Date.now();
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    };

    const handleTouchEnd = (e) => {
      const endTime = Date.now();
      const endX = e.changedTouches[0].clientX;
      const endY = e.changedTouches[0].clientY;

      const duration = endTime - startTime;
      const distance = Math.sqrt(Math.pow(endX - startX, 2) + Math.pow(endY - startY, 2));

      if (duration < 300 && distance < 10) {
        callback(e);
      }
    };

    element.addEventListener('touchstart', handleTouchStart);
    element.addEventListener('touchend', handleTouchEnd);

    return () => {
      element.removeEventListener('touchstart', handleTouchStart);
      element.removeEventListener('touchend', handleTouchEnd);
    };
  },

  /**
   * Handle double tap
   * @param {HTMLElement} element - Target element
   * @param {Function} callback - Callback function
   */
  doubleTap(element, callback) {
    let lastTap = 0;

    const handleTouchEnd = (e) => {
      const currentTime = new Date().getTime();
      const tapLength = currentTime - lastTap;

      if (tapLength < 300 && tapLength > 0) {
        callback(e);
        lastTap = 0;
      } else {
        lastTap = currentTime;
      }
    };

    element.addEventListener('touchend', handleTouchEnd);

    return () => {
      element.removeEventListener('touchend', handleTouchEnd);
    };
  },

  /**
   * Handle long press
   * @param {HTMLElement} element - Target element
   * @param {Function} callback - Callback function
   * @param {number} duration - Press duration in ms
   */
  longPress(element, callback, duration = 500) {
    let timer = null;

    const handleTouchStart = (e) => {
      timer = setTimeout(() => {
        callback(e);
      }, duration);
    };

    const handleTouchEnd = () => {
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
    };

    element.addEventListener('touchstart', handleTouchStart);
    element.addEventListener('touchend', handleTouchEnd);
    element.addEventListener('touchmove', handleTouchEnd);

    return () => {
      element.removeEventListener('touchstart', handleTouchStart);
      element.removeEventListener('touchend', handleTouchEnd);
      element.removeEventListener('touchmove', handleTouchEnd);
    };
  },

  /**
   * Handle swipe
   * @param {HTMLElement} element - Target element
   * @param {Object} callbacks - Swipe callbacks
   */
  swipe(element, callbacks = {}) {
    let startX = 0;
    let startY = 0;
    let endX = 0;
    let endY = 0;

    const handleTouchStart = (e) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    };

    const handleTouchEnd = (e) => {
      endX = e.changedTouches[0].clientX;
      endY = e.changedTouches[0].clientY;

      const diffX = endX - startX;
      const diffY = endY - startY;

      if (Math.abs(diffX) > Math.abs(diffY)) {
        if (diffX > 50 && callbacks.onSwipeRight) {
          callbacks.onSwipeRight(e);
        } else if (diffX < -50 && callbacks.onSwipeLeft) {
          callbacks.onSwipeLeft(e);
        }
      } else {
        if (diffY > 50 && callbacks.onSwipeDown) {
          callbacks.onSwipeDown(e);
        } else if (diffY < -50 && callbacks.onSwipeUp) {
          callbacks.onSwipeUp(e);
        }
      }
    };

    element.addEventListener('touchstart', handleTouchStart);
    element.addEventListener('touchend', handleTouchEnd);

    return () => {
      element.removeEventListener('touchstart', handleTouchStart);
      element.removeEventListener('touchend', handleTouchEnd);
    };
  },

  /**
   * Handle pinch
   * @param {HTMLElement} element - Target element
   * @param {Function} callback - Callback function
   */
  pinch(element, callback) {
    let initialDistance = 0;

    const getDistance = (touches) => {
      return Math.sqrt(
        Math.pow(touches[0].clientX - touches[1].clientX, 2) +
          Math.pow(touches[0].clientY - touches[1].clientY, 2)
      );
    };

    const handleTouchStart = (e) => {
      if (e.touches.length === 2) {
        initialDistance = getDistance(e.touches);
      }
    };

    const handleTouchMove = (e) => {
      if (e.touches.length === 2) {
        const currentDistance = getDistance(e.touches);
        const scale = currentDistance / initialDistance;
        callback(scale, e);
      }
    };

    element.addEventListener('touchstart', handleTouchStart);
    element.addEventListener('touchmove', handleTouchMove);

    return () => {
      element.removeEventListener('touchstart', handleTouchStart);
      element.removeEventListener('touchmove', handleTouchMove);
    };
  },
};

/**
 * Viewport Management
 */
export const viewport = {
  /**
   * Get viewport dimensions
   * @returns {Object} Viewport dimensions
   */
  getDimensions() {
    return {
      width: window.innerWidth,
      height: window.innerHeight,
    };
  },

  /**
   * Set viewport meta tag
   * @param {Object} options - Viewport options
   */
  setMeta(options = {}) {
    const { width = 'device-width', initialScale = 1, maximumScale = 1, userScalable = 'no' } = options;

    let meta = document.querySelector('meta[name="viewport"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'viewport';
      document.head.appendChild(meta);
    }

    meta.content = `width=${width}, initial-scale=${initialScale}, maximum-scale=${maximumScale}, user-scalable=${userScalable}`;
  },

  /**
   * Lock viewport
   */
  lock() {
    this.setMeta({ userScalable: 'no' });
  },

  /**
   * Unlock viewport
   */
  unlock() {
    this.setMeta({ userScalable: 'yes' });
  },

  /**
   * Handle viewport resize
   * @param {Function} callback - Callback function
   */
  onResize(callback) {
    const handleResize = () => {
      callback(this.getDimensions());
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  },
};

/**
 * Safe Area Handling
 */
export const safeArea = {
  /**
   * Get safe area insets
   * @returns {Object} Safe area insets
   */
  getInsets() {
    const style = getComputedStyle(document.documentElement);
    return {
      top: parseInt(style.getPropertyValue('--sat') || '0'),
      right: parseInt(style.getPropertyValue('--sar') || '0'),
      bottom: parseInt(style.getPropertyValue('--sab') || '0'),
      left: parseInt(style.getPropertyValue('--sal') || '0'),
    };
  },

  /**
   * Apply safe area padding
   * @param {HTMLElement} element - Target element
   */
  applyPadding(element) {
    element.style.paddingTop = 'env(safe-area-inset-top)';
    element.style.paddingRight = 'env(safe-area-inset-right)';
    element.style.paddingBottom = 'env(safe-area-inset-bottom)';
    element.style.paddingLeft = 'env(safe-area-inset-left)';
  },

  /**
   * Initialize safe area CSS variables
   */
  init() {
    const setSafeArea = () => {
      document.documentElement.style.setProperty('--sat', `${window.safeAreaInsetTop || 0}px`);
      document.documentElement.style.setProperty('--sar', `${window.safeAreaInsetRight || 0}px`);
      document.documentElement.style.setProperty('--sab', `${window.safeAreaInsetBottom || 0}px`);
      document.documentElement.style.setProperty('--sal', `${window.safeAreaInsetLeft || 0}px`);
    };

    setSafeArea();
    window.addEventListener('resize', setSafeArea);
  },
};

/**
 * Mobile Navigation
 */
export const navigation = {
  /**
   * Prevent pull to refresh
   */
  preventPullToRefresh() {
    document.body.style.overscrollBehavior = 'none';
  },

  /**
   * Enable pull to refresh
   */
  enablePullToRefresh() {
    document.body.style.overscrollBehavior = '';
  },

  /**
   * Handle back button
   * @param {Function} callback - Callback function
   */
  onBackButton(callback) {
    const handlePopState = () => {
      callback();
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  },

  /**
   * Push state
   * @param {Object} state - State object
   * @param {string} title - Page title
   * @param {string} url - Page URL
   */
  pushState(state, title, url) {
    window.history.pushState(state, title, url);
  },

  /**
   * Replace state
   * @param {Object} state - State object
   * @param {string} title - Page title
   * @param {string} url - Page URL
   */
  replaceState(state, title, url) {
    window.history.replaceState(state, title, url);
  },
};

/**
 * Haptic Feedback
 */
export const haptic = {
  /**
   * Light impact
   */
  light() {
    if (navigator.vibrate) {
      navigator.vibrate(10);
    }
  },

  /**
   * Medium impact
   */
  medium() {
    if (navigator.vibrate) {
      navigator.vibrate(20);
    }
  },

  /**
   * Heavy impact
   */
  heavy() {
    if (navigator.vibrate) {
      navigator.vibrate(30);
    }
  },

  /**
   * Success feedback
   */
  success() {
    if (navigator.vibrate) {
      navigator.vibrate([10, 50, 10]);
    }
  },

  /**
   * Warning feedback
   */
  warning() {
    if (navigator.vibrate) {
      navigator.vibrate([20, 50, 20]);
    }
  },

  /**
   * Error feedback
   */
  error() {
    if (navigator.vibrate) {
      navigator.vibrate([30, 50, 30, 50, 30]);
    }
  },
};

/**
 * Orientation Detection
 */
export const orientation = {
  /**
   * Get current orientation
   * @returns {string} Orientation ('portrait' or 'landscape')
   */
  get() {
    if (window.innerHeight > window.innerWidth) {
      return 'portrait';
    }
    return 'landscape';
  },

  /**
   * Check if portrait
   * @returns {boolean} True if portrait
   */
  isPortrait() {
    return this.get() === 'portrait';
  },

  /**
   * Check if landscape
   * @returns {boolean} True if landscape
   */
  isLandscape() {
    return this.get() === 'landscape';
  },

  /**
   * Handle orientation change
   * @param {Function} callback - Callback function
   */
  onChange(callback) {
    const handleChange = () => {
      callback(this.get());
    };

    window.addEventListener('orientationchange', handleChange);
    window.addEventListener('resize', handleChange);

    return () => {
      window.removeEventListener('orientationchange', handleChange);
      window.removeEventListener('resize', handleChange);
    };
  },
};

export default {
  detection,
  gestures,
  viewport,
  safeArea,
  navigation,
  haptic,
  orientation,
};
