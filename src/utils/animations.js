/**
 * Animation Utilities
 * Provides easing functions, animation presets, scroll animations,
 * gesture animations, transition utilities, animation sequencing, and performance optimization.
 */

/**
 * Easing Functions
 */
export const easing = {
  linear: (t) => t,
  easeInQuad: (t) => t * t,
  easeOutQuad: (t) => t * (2 - t),
  easeInOutQuad: (t) => (t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t),
  easeInCubic: (t) => t * t * t,
  easeOutCubic: (t) => --t * t * t + 1,
  easeInOutCubic: (t) => (t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1),
  easeInQuart: (t) => t * t * t * t,
  easeOutQuart: (t) => 1 - --t * t * t * t,
  easeInOutQuart: (t) => (t < 0.5 ? 8 * t * t * t * t : 1 - 8 * --t * t * t * t),
  easeInQuint: (t) => t * t * t * t * t,
  easeOutQuint: (t) => 1 + --t * t * t * t * t,
  easeInOutQuint: (t) => (t < 0.5 ? 16 * t * t * t * t * t : 1 + 16 * --t * t * t * t * t),
  easeInSine: (t) => 1 - Math.cos((t * Math.PI) / 2),
  easeOutSine: (t) => Math.sin((t * Math.PI) / 2),
  easeInOutSine: (t) => -(Math.cos(Math.PI * t) - 1) / 2,
  easeInExpo: (t) => (t === 0 ? 0 : Math.pow(2, 10 * t - 10)),
  easeOutExpo: (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
  easeInOutExpo: (t) =>
    t === 0 ? 0 : t === 1 ? 1 : t < 0.5 ? Math.pow(2, 20 * t - 10) / 2 : (2 - Math.pow(2, -20 * t + 10)) / 2,
  easeInCirc: (t) => 1 - Math.sqrt(1 - Math.pow(t, 2)),
  easeOutCirc: (t) => Math.sqrt(1 - Math.pow(t - 1, 2)),
  easeInOutCirc: (t) =>
    t < 0.5 ? (1 - Math.sqrt(1 - Math.pow(2 * t, 2))) / 2 : (Math.sqrt(1 - Math.pow(-2 * t + 2, 2)) + 1) / 2,
  easeInBack: (t) => 2.70158 * t * t * t - 1.70158 * t * t,
  easeOutBack: (t) => 1 + 2.70158 * Math.pow(t - 1, 3) + 1.70158 * Math.pow(t - 1, 2),
  easeInOutBack: (t) => {
    const c1 = 1.70158;
    const c2 = c1 * 1.525;
    return t < 0.5
      ? (Math.pow(2 * t, 2) * ((c2 + 1) * 2 * t - c2)) / 2
      : (Math.pow(2 * t - 2, 2) * ((c2 + 1) * (t * 2 - 2) + c2) + 2) / 2;
  },
  easeInElastic: (t) => {
    const c4 = (2 * Math.PI) / 3;
    return t === 0 ? 0 : t === 1 ? 1 : -Math.pow(2, 10 * t - 10) * Math.sin((t * 10 - 10.75) * c4);
  },
  easeOutElastic: (t) => {
    const c4 = (2 * Math.PI) / 3;
    return t === 0 ? 0 : t === 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4) + 1;
  },
  easeInOutElastic: (t) => {
    const c5 = (2 * Math.PI) / 4.5;
    return t === 0
      ? 0
      : t === 1
        ? 1
        : t < 0.5
          ? -(Math.pow(2, 20 * t - 10) * Math.sin((20 * t - 11.125) * c5)) / 2
          : (Math.pow(2, -20 * t + 10) * Math.sin((20 * t - 11.125) * c5)) / 2 + 1;
  },
  easeOutBounce: (t) => {
    const n1 = 7.5625;
    const d1 = 2.75;
    if (t < 1 / d1) {
      return n1 * t * t;
    } else if (t < 2 / d1) {
      return n1 * (t -= 1.5 / d1) * t + 0.75;
    } else if (t < 2.5 / d1) {
      return n1 * (t -= 2.25 / d1) * t + 0.9375;
    } else {
      return n1 * (t -= 2.625 / d1) * t + 0.984375;
    }
  },
  easeInBounce: (t) => 1 - easing.easeOutBounce(1 - t),
  easeInOutBounce: (t) =>
    t < 0.5 ? (1 - easing.easeOutBounce(1 - 2 * t)) / 2 : (1 + easing.easeOutBounce(2 * t - 1)) / 2,
};

/**
 * Animation Presets
 */
export const presets = {
  fadeIn: {
    from: { opacity: 0 },
    to: { opacity: 1 },
    duration: 300,
    easing: easing.easeOutCubic,
  },
  fadeOut: {
    from: { opacity: 1 },
    to: { opacity: 0 },
    duration: 300,
    easing: easing.easeInCubic,
  },
  slideInLeft: {
    from: { transform: 'translateX(-100%)', opacity: 0 },
    to: { transform: 'translateX(0)', opacity: 1 },
    duration: 300,
    easing: easing.easeOutCubic,
  },
  slideInRight: {
    from: { transform: 'translateX(100%)', opacity: 0 },
    to: { transform: 'translateX(0)', opacity: 1 },
    duration: 300,
    easing: easing.easeOutCubic,
  },
  slideInUp: {
    from: { transform: 'translateY(100%)', opacity: 0 },
    to: { transform: 'translateY(0)', opacity: 1 },
    duration: 300,
    easing: easing.easeOutCubic,
  },
  slideInDown: {
    from: { transform: 'translateY(-100%)', opacity: 0 },
    to: { transform: 'translateY(0)', opacity: 1 },
    duration: 300,
    easing: easing.easeOutCubic,
  },
  scaleIn: {
    from: { transform: 'scale(0)', opacity: 0 },
    to: { transform: 'scale(1)', opacity: 1 },
    duration: 300,
    easing: easing.easeOutBack,
  },
  scaleOut: {
    from: { transform: 'scale(1)', opacity: 1 },
    to: { transform: 'scale(0)', opacity: 0 },
    duration: 300,
    easing: easing.easeInBack,
  },
  bounce: {
    from: { transform: 'translateY(0)' },
    to: { transform: 'translateY(-20px)' },
    duration: 300,
    easing: easing.easeOutBounce,
  },
  shake: {
    keyframes: [
      { transform: 'translateX(0)' },
      { transform: 'translateX(-10px)' },
      { transform: 'translateX(10px)' },
      { transform: 'translateX(-10px)' },
      { transform: 'translateX(10px)' },
      { transform: 'translateX(0)' },
    ],
    duration: 500,
    easing: easing.easeInOutCubic,
  },
  pulse: {
    keyframes: [
      { transform: 'scale(1)', opacity: 1 },
      { transform: 'scale(1.05)', opacity: 0.8 },
      { transform: 'scale(1)', opacity: 1 },
    ],
    duration: 1000,
    easing: easing.easeInOutSine,
  },
};

/**
 * Core Animation Function
 * @param {Object} options - Animation options
 * @returns {Promise<void>}
 */
export function animate(options) {
  const {
    element,
    from,
    to,
    duration = 300,
    easing: easingFn = easing.easeOutCubic,
    delay = 0,
    onUpdate,
    onComplete,
  } = options;

  return new Promise((resolve) => {
    setTimeout(() => {
      const start = performance.now();
      const initialStyles = {};

      // Get initial styles
      Object.keys(from).forEach((prop) => {
        initialStyles[prop] = parseFloat(getComputedStyle(element)[prop]) || 0;
      });

      function update(currentTime) {
        const elapsed = currentTime - start;
        const progress = Math.min(elapsed / duration, 1);
        const easedProgress = easingFn(progress);

        // Apply styles
        Object.keys(from).forEach((prop) => {
          const fromValue = from[prop];
          const toValue = to[prop];
          const currentValue = fromValue + (toValue - fromValue) * easedProgress;

          if (prop === 'transform') {
            element.style[prop] = toValue.replace(/[\d.-]+/g, (match) => {
              return parseFloat(match) * easedProgress;
            });
          } else if (prop === 'opacity') {
            element.style[prop] = currentValue;
          } else {
            element.style[prop] = `${currentValue}px`;
          }
        });

        if (onUpdate) {
          onUpdate(easedProgress, element);
        }

        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          if (onComplete) {
            onComplete(element);
          }
          resolve();
        }
      }

      requestAnimationFrame(update);
    }, delay);
  });
}

/**
 * Scroll Animations
 */
export const scroll = {
  /**
   * Scroll to element
   * @param {HTMLElement} element - Target element
   * @param {Object} options - Scroll options
   */
  toElement(element, options = {}) {
    const { behavior = 'smooth', block = 'start', inline = 'nearest' } = options;
    element.scrollIntoView({ behavior, block, inline });
  },

  /**
   * Scroll to top
   * @param {Object} options - Scroll options
   */
  toTop(options = {}) {
    const { behavior = 'smooth' } = options;
    window.scrollTo({ top: 0, behavior });
  },

  /**
   * Scroll to position
   * @param {number} y - Y position
   * @param {Object} options - Scroll options
   */
  toPosition(y, options = {}) {
    const { behavior = 'smooth' } = options;
    window.scrollTo({ top: y, behavior });
  },

  /**
   * Animate on scroll
   * @param {HTMLElement} element - Target element
   * @param {Object} animation - Animation config
   */
  onScroll(element, animation) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate({ element, ...animation });
            observer.unobserve(element);
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  },

  /**
   * Parallax effect
   * @param {HTMLElement} element - Target element
   * @param {number} speed - Parallax speed
   */
  parallax(element, speed = 0.5) {
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      element.style.transform = `translateY(${scrolled * speed}px)`;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  },
};

/**
 * Gesture Animations
 */
export const gesture = {
  /**
   * Swipe detection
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
          callbacks.onSwipeRight();
        } else if (diffX < -50 && callbacks.onSwipeLeft) {
          callbacks.onSwipeLeft();
        }
      } else {
        if (diffY > 50 && callbacks.onSwipeDown) {
          callbacks.onSwipeDown();
        } else if (diffY < -50 && callbacks.onSwipeUp) {
          callbacks.onSwipeUp();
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
   * Drag animation
   * @param {HTMLElement} element - Target element
   * @param {Object} options - Drag options
   */
  drag(element) {
    let isDragging = false;
    let startX = 0;
    let startY = 0;
    let initialX = 0;
    let initialY = 0;

    const handleMouseDown = (e) => {
      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;
      initialX = element.offsetLeft;
      initialY = element.offsetTop;
      element.style.cursor = 'grabbing';
    };

    const handleMouseMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      element.style.left = `${initialX + dx}px`;
      element.style.top = `${initialY + dy}px`;
    };

    const handleMouseUp = () => {
      isDragging = false;
      element.style.cursor = 'grab';
    };

    element.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      element.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  },
};

/**
 * Transition Utilities
 */
export const transition = {
  /**
   * Apply CSS transition
   * @param {HTMLElement} element - Target element
   * @param {Object} properties - Transition properties
   */
  apply(element, properties) {
    const { property = 'all', duration = 300, easing: easingFn = 'ease-out', delay = 0 } = properties;
    element.style.transition = `${property} ${duration}ms ${easingFn} ${delay}ms`;
  },

  /**
   * Remove CSS transition
   * @param {HTMLElement} element - Target element
   */
  remove(element) {
    element.style.transition = '';
  },

  /**
   * Wait for transition end
   * @param {HTMLElement} element - Target element
   * @returns {Promise<void>}
   */
  waitForEnd(element) {
    return new Promise((resolve) => {
      const handleEnd = () => {
        element.removeEventListener('transitionend', handleEnd);
        resolve();
      };
      element.addEventListener('transitionend', handleEnd);
    });
  },
};

/**
 * Animation Sequencing
 */
export const sequence = {
  /**
   * Run animations in sequence
   * @param {Array} animations - Array of animation configs
   * @returns {Promise<void>}
   */
  async run(animations) {
    for (const config of animations) {
      await animate(config);
    }
  },

  /**
   * Run animations in parallel
   * @param {Array} animations - Array of animation configs
   * @returns {Promise<void>}
   */
  parallel(animations) {
    return Promise.all(animations.map((config) => animate(config)));
  },

  /**
   * Create animation chain
   * @param {Array} animations - Array of animation configs
   * @returns {Object} Chain controller
   */
  chain(animations) {
    let currentIndex = 0;

    return {
      async next() {
        if (currentIndex < animations.length) {
          await animate(animations[currentIndex]);
          currentIndex++;
        }
      },
      async play() {
        while (currentIndex < animations.length) {
          await animate(animations[currentIndex]);
          currentIndex++;
        }
      },
      reset() {
        currentIndex = 0;
      },
    };
  },
};

/**
 * Performance Optimization
 */
export const performance = {
  /**
   * Throttle animation
   * @param {Function} fn - Function to throttle
   * @param {number} limit - Time limit in ms
   * @returns {Function} Throttled function
   */
  throttle(fn, limit = 16) {
    let inThrottle = false;
    return function (...args) {
      if (!inThrottle) {
        fn.apply(this, args);
        inThrottle = true;
        setTimeout(() => (inThrottle = false), limit);
      }
    };
  },

  /**
   * Debounce animation
   * @param {Function} fn - Function to debounce
   * @param {number} delay - Delay in ms
   * @returns {Function} Debounced function
   */
  debounce(fn, delay = 100) {
    let timeoutId;
    return function (...args) {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => fn.apply(this, args), delay);
    };
  },

  /**
   * Request animation frame wrapper
   * @param {Function} fn - Function to wrap
   * @returns {Function} Wrapped function
   */
  raf(fn) {
    return (...args) => requestAnimationFrame(() => fn(...args));
  },
};

export default {
  easing,
  presets,
  animate,
  scroll,
  gesture,
  transition,
  sequence,
  performance,
};
