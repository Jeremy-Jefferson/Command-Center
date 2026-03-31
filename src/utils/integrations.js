// Integration ecosystem utilities

// Webhook management
class WebhookManager {
  constructor() {
    this.webhooks = new Map()
  }

  register(event, url, options = {}) {
    const webhook = {
      id: Math.random().toString(36).substr(2, 9),
      event,
      url,
      secret: options.secret || this.generateSecret(),
      active: true,
      createdAt: new Date().toISOString(),
      lastTriggered: null,
      failureCount: 0,
    }

    if (!this.webhooks.has(event)) {
      this.webhooks.set(event, [])
    }
    this.webhooks.get(event).push(webhook)

    return webhook
  }

  unregister(webhookId) {
    for (const [, webhooks] of this.webhooks.entries()) {
      const index = webhooks.findIndex((w) => w.id === webhookId)
      if (index !== -1) {
        webhooks.splice(index, 1)
        return true
      }
    }
    return false
  }

  async trigger(event, payload) {
    const webhooks = this.webhooks.get(event) || []
    const activeWebhooks = webhooks.filter((w) => w.active)

    const results = await Promise.allSettled(
      activeWebhooks.map((webhook) => this.send(webhook, payload))
    )

    return results.map((result, index) => ({
      webhook: activeWebhooks[index],
      success: result.status === 'fulfilled',
      error: result.status === 'rejected' ? result.reason : null,
    }))
  }

  async send(webhook, payload) {
    const signature = this.signPayload(payload, webhook.secret)

    const response = await fetch(webhook.url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Webhook-Signature': signature,
      },
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      webhook.failureCount++
      if (webhook.failureCount >= 5) {
        webhook.active = false
      }
      throw new Error(`Webhook failed: ${response.status}`)
    }

    webhook.lastTriggered = new Date().toISOString()
    webhook.failureCount = 0

    return response
  }

  generateSecret() {
    return Array.from(crypto.getRandomValues(new Uint8Array(32)))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('')
  }

  signPayload(payload, secret) {
    // In production, use HMAC-SHA256
    return btoa(JSON.stringify(payload) + secret)
  }
}

export const webhookManager = new WebhookManager()

// API key management
class APIKeyManager {
  constructor() {
    this.keys = new Map()
  }

  generateKey(userId, permissions = []) {
    const key = `sk_${Array.from(crypto.getRandomValues(new Uint8Array(32)))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('')}`

    const apiKey = {
      id: Math.random().toString(36).substr(2, 9),
      key,
      userId,
      permissions,
      active: true,
      createdAt: new Date().toISOString(),
      lastUsed: null,
      usageCount: 0,
    }

    this.keys.set(key, apiKey)
    return apiKey
  }

  validateKey(key) {
    const apiKey = this.keys.get(key)

    if (!apiKey || !apiKey.active) {
      return { valid: false, error: 'Invalid API key' }
    }

    apiKey.lastUsed = new Date().toISOString()
    apiKey.usageCount++

    return { valid: true, apiKey }
  }

  revokeKey(key) {
    const apiKey = this.keys.get(key)
    if (apiKey) {
      apiKey.active = false
      return true
    }
    return false
  }

  getKeysByUser(userId) {
    return Array.from(this.keys.values()).filter((k) => k.userId === userId)
  }
}

export const apiKeyManager = new APIKeyManager()

// OAuth integration
class OAuthManager {
  constructor() {
    this.providers = new Map()
  }

  registerProvider(name, config) {
    this.providers.set(name, {
      name,
      clientId: config.clientId,
      clientSecret: config.clientSecret,
      authorizeUrl: config.authorizeUrl,
      tokenUrl: config.tokenUrl,
      scope: config.scope || [],
      redirectUri: config.redirectUri,
    })
  }

  getAuthorizationUrl(providerName, state) {
    const provider = this.providers.get(providerName)
    if (!provider) throw new Error('Provider not found')

    const params = new URLSearchParams({
      client_id: provider.clientId,
      redirect_uri: provider.redirectUri,
      response_type: 'code',
      scope: provider.scope.join(' '),
      state,
    })

    return `${provider.authorizeUrl}?${params.toString()}`
  }

  async exchangeCode(providerName, code) {
    const provider = this.providers.get(providerName)
    if (!provider) throw new Error('Provider not found')

    const response = await fetch(provider.tokenUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        client_id: provider.clientId,
        client_secret: provider.clientSecret,
        code,
        redirect_uri: provider.redirectUri,
        grant_type: 'authorization_code',
      }),
    })

    return response.json()
  }
}

export const oauthManager = new OAuthManager()

// Slack integration
export async function sendSlackNotification(webhookUrl, message) {
  const response = await fetch(webhookUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      text: message.text,
      blocks: message.blocks,
      attachments: message.attachments,
    }),
  })

  return response.ok
}

// Discord integration
export async function sendDiscordNotification(webhookUrl, message) {
  const response = await fetch(webhookUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      content: message.content,
      embeds: message.embeds,
    }),
  })

  return response.ok
}

// GitHub integration
class GitHubIntegration {
  constructor(token) {
    this.token = token
    this.baseUrl = 'https://api.github.com'
  }

  async request(endpoint, options = {}) {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      headers: {
        Authorization: `token ${this.token}`,
        Accept: 'application/vnd.github.v3+json',
        ...options.headers,
      },
    })

    return response.json()
  }

  async getRepos() {
    return this.request('/user/repos')
  }

  async getIssues(owner, repo) {
    return this.request(`/repos/${owner}/${repo}/issues`)
  }

  async createIssue(owner, repo, issue) {
    return this.request(`/repos/${owner}/${repo}/issues`, {
      method: 'POST',
      body: JSON.stringify(issue),
    })
  }
}

export function createGitHubIntegration(token) {
  return new GitHubIntegration(token)
}

// Zapier integration
export async function triggerZapierHook(hookUrl, data) {
  const response = await fetch(hookUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })

  return response.ok
}

// IFTTT integration
export async function triggerIFTTT(event, key, data = {}) {
  const url = `https://maker.ifttt.com/trigger/${event}/with/${key}`

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })

  return response.ok
}

// Email integration
export async function sendEmail(to, subject, body, options = {}) {
  // Integration with email services like SendGrid, Mailgun, etc.
  console.log('Sending email:', { to, subject, body, options })
  return { success: true, messageId: `MSG-${Date.now()}` }
}

// SMS integration
export async function sendSMS(phoneNumber, message) {
  // Integration with SMS services like Twilio, etc.
  console.log('Sending SMS:', { phoneNumber, message })
  return { success: true, messageId: `SMS-${Date.now()}` }
}

// Push notification integration
export async function sendPushNotification(userId, notification) {
  // Integration with push notification services
  console.log('Sending push notification:', { userId, notification })
  return { success: true, notificationId: `PUSH-${Date.now()}` }
}
