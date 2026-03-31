/**
 * Collaboration Utilities
 * Provides user presence, comments system, mentions, activity feed,
 * notifications, sharing utilities, and permissions management.
 */

const PRESENCE_KEY = 'user_presence';
const COMMENTS_KEY = 'comments';
const ACTIVITY_KEY = 'activity_feed';

/**
 * User Presence
 */
export const presence = {
  /**
   * Set user presence
   * @param {string} userId - User ID
   * @param {Object} status - Presence status
   */
  set(userId, status = {}) {
    const presenceData = this.getAll();
    presenceData[userId] = {
      ...status,
      lastSeen: new Date().toISOString(),
      online: true,
    };
    localStorage.setItem(PRESENCE_KEY, JSON.stringify(presenceData));
  },

  /**
   * Get user presence
   * @param {string} userId - User ID
   * @returns {Object} Presence data
   */
  get(userId) {
    const presenceData = this.getAll();
    return presenceData[userId] || { online: false, lastSeen: null };
  },

  /**
   * Get all presence data
   * @returns {Object} All presence data
   */
  getAll() {
    try {
      const data = localStorage.getItem(PRESENCE_KEY);
      return data ? JSON.parse(data) : {};
    } catch (error) {
      console.error('Failed to get presence data:', error);
      return {};
    }
  },

  /**
   * Get online users
   * @returns {Array} Online user IDs
   */
  getOnline() {
    const presenceData = this.getAll();
    return Object.entries(presenceData)
      .filter(([, data]) => data.online)
      .map(([userId]) => userId);
  },

  /**
   * Remove user presence
   * @param {string} userId - User ID
   */
  remove(userId) {
    const presenceData = this.getAll();
    delete presenceData[userId];
    localStorage.setItem(PRESENCE_KEY, JSON.stringify(presenceData));
  },

  /**
   * Set user offline
   * @param {string} userId - User ID
   */
  setOffline(userId) {
    const presenceData = this.getAll();
    if (presenceData[userId]) {
      presenceData[userId].online = false;
      presenceData[userId].lastSeen = new Date().toISOString();
      localStorage.setItem(PRESENCE_KEY, JSON.stringify(presenceData));
    }
  },
};

/**
 * Comments System
 */
export const comments = {
  /**
   * Add comment
   * @param {string} resourceId - Resource ID
   * @param {Object} comment - Comment data
   * @returns {Object} Created comment
   */
  add(resourceId, comment) {
    const allComments = this.getAll(resourceId);
    const newComment = {
      id: Date.now(),
      ...comment,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    allComments.push(newComment);
    this.save(resourceId, allComments);
    return newComment;
  },

  /**
   * Get comments for resource
   * @param {string} resourceId - Resource ID
   * @returns {Array} Comments
   */
  getAll(resourceId) {
    try {
      const data = localStorage.getItem(`${COMMENTS_KEY}_${resourceId}`);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Failed to get comments:', error);
      return [];
    }
  },

  /**
   * Update comment
   * @param {string} resourceId - Resource ID
   * @param {number} commentId - Comment ID
   * @param {Object} updates - Updates to apply
   * @returns {Object} Updated comment
   */
  update(resourceId, commentId, updates) {
    const allComments = this.getAll(resourceId);
    const index = allComments.findIndex((c) => c.id === commentId);
    if (index !== -1) {
      allComments[index] = {
        ...allComments[index],
        ...updates,
        updatedAt: new Date().toISOString(),
      };
      this.save(resourceId, allComments);
      return allComments[index];
    }
    return null;
  },

  /**
   * Delete comment
   * @param {string} resourceId - Resource ID
   * @param {number} commentId - Comment ID
   */
  delete(resourceId, commentId) {
    const allComments = this.getAll(resourceId);
    const filtered = allComments.filter((c) => c.id !== commentId);
    this.save(resourceId, filtered);
  },

  /**
   * Save comments
   * @param {string} resourceId - Resource ID
   * @param {Array} comments - Comments to save
   */
  save(resourceId, comments) {
    localStorage.setItem(`${COMMENTS_KEY}_${resourceId}`, JSON.stringify(comments));
  },

  /**
   * Reply to comment
   * @param {string} resourceId - Resource ID
   * @param {number} parentCommentId - Parent comment ID
   * @param {Object} reply - Reply data
   * @returns {Object} Created reply
   */
  reply(resourceId, parentCommentId, reply) {
    const allComments = this.getAll(resourceId);
    const parentIndex = allComments.findIndex((c) => c.id === parentCommentId);
    if (parentIndex !== -1) {
      if (!allComments[parentIndex].replies) {
        allComments[parentIndex].replies = [];
      }
      const newReply = {
        id: Date.now(),
        ...reply,
        createdAt: new Date().toISOString(),
      };
      allComments[parentIndex].replies.push(newReply);
      this.save(resourceId, allComments);
      return newReply;
    }
    return null;
  },
};

/**
 * Mentions
 */
export const mentions = {
  /**
   * Parse mentions from text
   * @param {string} text - Text to parse
   * @returns {Array} Mentioned usernames
   */
  parse(text) {
    const mentionRegex = /@(\w+)/g;
    const matches = text.match(mentionRegex);
    return matches ? matches.map((m) => m.slice(1)) : [];
  },

  /**
   * Highlight mentions in text
   * @param {string} text - Text to highlight
   * @returns {string} HTML with highlighted mentions
   */
  highlight(text) {
    return text.replace(/@(\w+)/g, '<span class="mention">@$1</span>');
  },

  /**
   * Create mention
   * @param {string} username - Username to mention
   * @returns {string} Mention string
   */
  create(username) {
    return `@${username}`;
  },

  /**
   * Check if text contains mentions
   * @param {string} text - Text to check
   * @returns {boolean} True if contains mentions
   */
  hasMentions(text) {
    return /@(\w+)/.test(text);
  },
};

/**
 * Activity Feed
 */
export const activity = {
  /**
   * Add activity
   * @param {Object} activityData - Activity data
   */
  add(activityData) {
    const feed = this.getAll();
    const newActivity = {
      id: Date.now(),
      ...activityData,
      timestamp: new Date().toISOString(),
    };
    feed.unshift(newActivity);

    // Keep only last 100 activities
    if (feed.length > 100) {
      feed.pop();
    }

    localStorage.setItem(ACTIVITY_KEY, JSON.stringify(feed));
    return newActivity;
  },

  /**
   * Get all activities
   * @returns {Array} Activity feed
   */
  getAll() {
    try {
      const data = localStorage.getItem(ACTIVITY_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Failed to get activity feed:', error);
      return [];
    }
  },

  /**
   * Get activities by type
   * @param {string} type - Activity type
   * @returns {Array} Filtered activities
   */
  getByType(type) {
    return this.getAll().filter((a) => a.type === type);
  },

  /**
   * Get activities by user
   * @param {string} userId - User ID
   * @returns {Array} Filtered activities
   */
  getByUser(userId) {
    return this.getAll().filter((a) => a.userId === userId);
  },

  /**
   * Clear activities
   */
  clear() {
    localStorage.setItem(ACTIVITY_KEY, JSON.stringify([]));
  },
};

/**
 * Notifications
 */
export const notifications = {
  listeners: [],

  /**
   * Send notification
   * @param {Object} notification - Notification data
   */
  send(notification) {
    const newNotification = {
      id: Date.now(),
      ...notification,
      read: false,
      timestamp: new Date().toISOString(),
    };

    this.notifyListeners(newNotification);

    // Show browser notification if permitted
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(notification.title, {
        body: notification.message,
        icon: notification.icon,
      });
    }

    return newNotification;
  },

  /**
   * Subscribe to notifications
   * @param {Function} listener - Callback function
   * @returns {Function} Unsubscribe function
   */
  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  },

  /**
   * Notify all listeners
   * @param {Object} notification - Notification data
   */
  notifyListeners(notification) {
    this.listeners.forEach((listener) => listener(notification));
  },

  /**
   * Request notification permission
   * @returns {Promise<string>} Permission status
   */
  async requestPermission() {
    if ('Notification' in window) {
      return await Notification.requestPermission();
    }
    return 'denied';
  },
};

/**
 * Sharing Utilities
 */
export const sharing = {
  /**
   * Share content
   * @param {Object} data - Data to share
   * @returns {Promise<boolean>} True if shared
   */
  async share(data) {
    if (navigator.share) {
      try {
        await navigator.share(data);
        return true;
      } catch (error) {
        console.error('Share failed:', error);
        return false;
      }
    }

    // Fallback: copy to clipboard
    if (data.url) {
      await navigator.clipboard.writeText(data.url);
      return true;
    }

    return false;
  },

  /**
   * Copy to clipboard
   * @param {string} text - Text to copy
   * @returns {Promise<boolean>} True if copied
   */
  async copyToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (error) {
      console.error('Copy failed:', error);
      return false;
    }
  },

  /**
   * Generate share URL
   * @param {string} baseUrl - Base URL
   * @param {Object} params - URL parameters
   * @returns {string} Share URL
   */
  generateShareURL(baseUrl, params = {}) {
    const url = new URL(baseUrl);
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.append(key, value);
    });
    return url.toString();
  },

  /**
   * Share to social media
   * @param {string} platform - Social platform
   * @param {Object} data - Share data
   */
  shareToSocial(platform, data) {
    const { url, text } = data;
    const encodedUrl = encodeURIComponent(url);
    const encodedText = encodeURIComponent(text);

    const shareUrls = {
      twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedText}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      whatsapp: `https://wa.me/?text=${encodedText}%20${encodedUrl}`,
    };

    const shareUrl = shareUrls[platform];
    if (shareUrl) {
      window.open(shareUrl, '_blank', 'width=600,height=400');
    }
  },
};

/**
 * Permissions Management
 */
export const permissions = {
  /**
   * Check if user has permission
   * @param {Object} userPermissions - User permissions
   * @param {string} requiredPermission - Required permission
   * @returns {boolean} True if has permission
   */
  has(userPermissions, requiredPermission) {
    if (!userPermissions) return false;
    if (userPermissions.includes('*')) return true;
    return userPermissions.includes(requiredPermission);
  },

  /**
   * Check if user has any of the permissions
   * @param {Object} userPermissions - User permissions
   * @param {Array} requiredPermissions - Required permissions
   * @returns {boolean} True if has any permission
   */
  hasAny(userPermissions, requiredPermissions) {
    return requiredPermissions.some((permission) => this.has(userPermissions, permission));
  },

  /**
   * Check if user has all permissions
   * @param {Object} userPermissions - User permissions
   * @param {Array} requiredPermissions - Required permissions
   * @returns {boolean} True if has all permissions
   */
  hasAll(userPermissions, requiredPermissions) {
    return requiredPermissions.every((permission) => this.has(userPermissions, permission));
  },

  /**
   * Filter items by permission
   * @param {Array} items - Items to filter
   * @param {Object} userPermissions - User permissions
   * @param {string} permissionKey - Permission key in items
   * @returns {Array} Filtered items
   */
  filterByPermission(items, userPermissions, permissionKey = 'permission') {
    return items.filter((item) => {
      if (!item[permissionKey]) return true;
      return this.has(userPermissions, item[permissionKey]);
    });
  },
};

export default {
  presence,
  comments,
  mentions,
  activity,
  notifications,
  sharing,
  permissions,
};
