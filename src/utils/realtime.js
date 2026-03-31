// Real-time features with WebSocket support

class RealtimeManager {
  constructor() {
    this.socket = null
    this.listeners = new Map()
    this.reconnectAttempts = 0
    this.maxReconnectAttempts = 5
    this.reconnectDelay = 1000
    this.isConnecting = false
    this.messageQueue = []
  }

  // Connect to WebSocket server
  connect(url) {
    if (this.socket?.readyState === WebSocket.OPEN) return

    this.isConnecting = true
    this.socket = new WebSocket(url)

    this.socket.onopen = () => {
      console.log('WebSocket connected')
      this.isConnecting = false
      this.reconnectAttempts = 0
      this.flushMessageQueue()
      this.emit('connect')
    }

    this.socket.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data)
        this.emit(data.type, data.payload)
      } catch (error) {
        console.error('Failed to parse WebSocket message:', error)
      }
    }

    this.socket.onclose = () => {
      console.log('WebSocket disconnected')
      this.isConnecting = false
      this.emit('disconnect')
      this.attemptReconnect(url)
    }

    this.socket.onerror = (error) => {
      console.error('WebSocket error:', error)
      this.emit('error', error)
    }
  }

  // Attempt to reconnect
  attemptReconnect(url) {
    if (this.reconnectAttempts >= this.maxReconnectAttempts) {
      console.log('Max reconnect attempts reached')
      return
    }

    this.reconnectAttempts++
    const delay = this.reconnectDelay * Math.pow(2, this.reconnectAttempts - 1)

    console.log(`Attempting to reconnect in ${delay}ms (attempt ${this.reconnectAttempts})`)
    setTimeout(() => this.connect(url), delay)
  }

  // Send message
  send(type, payload) {
    const message = JSON.stringify({ type, payload })

    if (this.socket?.readyState === WebSocket.OPEN) {
      this.socket.send(message)
    } else {
      this.messageQueue.push(message)
    }
  }

  // Flush message queue
  flushMessageQueue() {
    while (this.messageQueue.length > 0) {
      const message = this.messageQueue.shift()
      this.socket.send(message)
    }
  }

  // Subscribe to event
  on(event, callback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set())
    }
    this.listeners.get(event).add(callback)

    return () => this.off(event, callback)
  }

  // Unsubscribe from event
  off(event, callback) {
    const eventListeners = this.listeners.get(event)
    if (eventListeners) {
      eventListeners.delete(callback)
    }
  }

  // Emit event
  emit(event, data) {
    const eventListeners = this.listeners.get(event)
    if (eventListeners) {
      eventListeners.forEach((callback) => callback(data))
    }
  }

  // Disconnect
  disconnect() {
    if (this.socket) {
      this.socket.close()
      this.socket = null
    }
  }

  // Get connection status
  get isConnected() {
    return this.socket?.readyState === WebSocket.OPEN
  }
}

export const realtimeManager = new RealtimeManager()

// Activity feed manager
class ActivityFeed {
  constructor() {
    this.activities = []
    this.maxSize = 100
    this.listeners = new Set()
  }

  // Add activity
  add(activity) {
    this.activities.unshift({
      id: Date.now(),
      timestamp: new Date().toISOString(),
      ...activity,
    })

    // Limit size
    if (this.activities.length > this.maxSize) {
      this.activities = this.activities.slice(0, this.maxSize)
    }

    this.notify()
  }

  // Get activities
  get(limit = 20) {
    return this.activities.slice(0, limit)
  }

  // Clear activities
  clear() {
    this.activities = []
    this.notify()
  }

  // Subscribe to updates
  subscribe(callback) {
    this.listeners.add(callback)
    return () => this.listeners.delete(callback)
  }

  // Notify listeners
  notify() {
    this.listeners.forEach((callback) => callback(this.activities))
  }
}

export const activityFeed = new ActivityFeed()

// Notification manager
class NotificationManager {
  constructor() {
    this.notifications = []
    this.permission = Notification.permission
    this.listeners = new Set()
  }

  // Request permission
  async requestPermission() {
    if ('Notification' in window) {
      this.permission = await Notification.requestPermission()
    }
    return this.permission
  }

  // Show notification
  show(title, options = {}) {
    const notification = {
      id: Date.now(),
      title,
      ...options,
      timestamp: new Date().toISOString(),
      read: false,
    }

    this.notifications.unshift(notification)

    // Show browser notification if permitted
    if (this.permission === 'granted' && !options.silent) {
      new Notification(title, {
        body: options.body,
        icon: options.icon || '/favicon.svg',
        tag: options.tag,
      })
    }

    this.notify()
    return notification
  }

  // Mark as read
  markAsRead(id) {
    const notification = this.notifications.find((n) => n.id === id)
    if (notification) {
      notification.read = true
      this.notify()
    }
  }

  // Mark all as read
  markAllAsRead() {
    this.notifications.forEach((n) => (n.read = true))
    this.notify()
  }

  // Get notifications
  get(unreadOnly = false) {
    if (unreadOnly) {
      return this.notifications.filter((n) => !n.read)
    }
    return this.notifications
  }

  // Clear notifications
  clear() {
    this.notifications = []
    this.notify()
  }

  // Subscribe to updates
  subscribe(callback) {
    this.listeners.add(callback)
    return () => this.listeners.delete(callback)
  }

  // Notify listeners
  notify() {
    this.listeners.forEach((callback) => callback(this.notifications))
  }
}

export const notificationManager = new NotificationManager()

// Presence manager (for collaborative features)
class PresenceManager {
  constructor() {
    this.users = new Map()
    this.currentUser = null
    this.listeners = new Set()
  }

  // Set current user
  setCurrentUser(user) {
    this.currentUser = user
    this.updatePresence('online')
  }

  // Update presence
  updatePresence(status) {
    if (this.currentUser) {
      this.users.set(this.currentUser.id, {
        ...this.currentUser,
        status,
        lastSeen: new Date().toISOString(),
      })
      this.notify()
    }
  }

  // Add user
  addUser(user) {
    this.users.set(user.id, {
      ...user,
      lastSeen: new Date().toISOString(),
    })
    this.notify()
  }

  // Remove user
  removeUser(userId) {
    this.users.delete(userId)
    this.notify()
  }

  // Get online users
  getOnlineUsers() {
    return Array.from(this.users.values()).filter((u) => u.status === 'online')
  }

  // Get all users
  getAllUsers() {
    return Array.from(this.users.values())
  }

  // Subscribe to updates
  subscribe(callback) {
    this.listeners.add(callback)
    return () => this.listeners.delete(callback)
  }

  // Notify listeners
  notify() {
    this.listeners.forEach((callback) => callback(Array.from(this.users.values())))
  }
}

export const presenceManager = new PresenceManager()

// Typing indicator
class TypingIndicator {
  constructor() {
    this.typingUsers = new Map()
    this.listeners = new Set()
    this.timeout = 3000
  }

  // User started typing
  startTyping(userId, context) {
    const key = `${userId}-${context}`
    const existing = this.typingUsers.get(key)

    if (existing) {
      clearTimeout(existing.timeout)
    }

    const timeout = setTimeout(() => {
      this.stopTyping(userId, context)
    }, this.timeout)

    this.typingUsers.set(key, { userId, context, timeout })
    this.notify()
  }

  // User stopped typing
  stopTyping(userId, context) {
    const key = `${userId}-${context}`
    const existing = this.typingUsers.get(key)

    if (existing) {
      clearTimeout(existing.timeout)
      this.typingUsers.delete(key)
      this.notify()
    }
  }

  // Get typing users for context
  getTypingUsers(context) {
    return Array.from(this.typingUsers.values())
      .filter((u) => u.context === context)
      .map((u) => u.userId)
  }

  // Subscribe to updates
  subscribe(callback) {
    this.listeners.add(callback)
    return () => this.listeners.delete(callback)
  }

  // Notify listeners
  notify() {
    this.listeners.forEach((callback) =>
      callback(Array.from(this.typingUsers.values()))
    )
  }
}

export const typingIndicator = new TypingIndicator()
