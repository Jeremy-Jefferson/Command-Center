// Monetization utilities

// Subscription plans
export const subscriptionPlans = {
  free: {
    id: 'free',
    name: 'Free',
    price: 0,
    interval: 'month',
    features: [
      'Up to 3 projects',
      'Basic analytics',
      'Community support',
      '1GB storage',
    ],
    limits: {
      projects: 3,
      storage: 1073741824, // 1GB in bytes
      teamMembers: 1,
      apiCalls: 1000,
    },
  },
  pro: {
    id: 'pro',
    name: 'Pro',
    price: 29,
    interval: 'month',
    features: [
      'Unlimited projects',
      'Advanced analytics',
      'Priority support',
      '10GB storage',
      'Team collaboration',
      'API access',
    ],
    limits: {
      projects: -1, // unlimited
      storage: 10737418240, // 10GB in bytes
      teamMembers: 10,
      apiCalls: 10000,
    },
  },
  enterprise: {
    id: 'enterprise',
    name: 'Enterprise',
    price: 99,
    interval: 'month',
    features: [
      'Everything in Pro',
      'Custom integrations',
      'Dedicated support',
      'Unlimited storage',
      'Advanced security',
      'SLA guarantee',
      'Custom branding',
    ],
    limits: {
      projects: -1,
      storage: -1,
      teamMembers: -1,
      apiCalls: -1,
    },
  },
}

// Pricing calculator
export function calculatePrice(planId, quantity = 1, interval = 'month') {
  const plan = subscriptionPlans[planId]
  if (!plan) return null

  let price = plan.price * quantity

  // Annual discount
  if (interval === 'year') {
    price = price * 12 * 0.8 // 20% discount
  }

  return {
    plan: plan.name,
    quantity,
    interval,
    unitPrice: plan.price,
    totalPrice: price,
    discount: interval === 'year' ? 20 : 0,
  }
}

// Usage tracking
class UsageTracker {
  constructor() {
    this.usage = new Map()
  }

  track(feature, amount = 1) {
    const current = this.usage.get(feature) || 0
    this.usage.set(feature, current + amount)
  }

  getUsage(feature) {
    return this.usage.get(feature) || 0
  }

  getAllUsage() {
    return Object.fromEntries(this.usage)
  }

  reset(feature) {
    if (feature) {
      this.usage.delete(feature)
    } else {
      this.usage.clear()
    }
  }

  checkLimit(feature, limit) {
    const usage = this.getUsage(feature)
    return {
      usage,
      limit,
      remaining: limit === -1 ? -1 : Math.max(0, limit - usage),
      exceeded: limit !== -1 && usage >= limit,
    }
  }
}

export const usageTracker = new UsageTracker()

// Invoice generator
export function generateInvoice(subscription, user) {
  const invoice = {
    id: `INV-${Date.now()}`,
    number: `#${Math.floor(Math.random() * 10000).toString().padStart(5, '0')}`,
    date: new Date().toISOString(),
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'pending',
    customer: {
      name: user.name,
      email: user.email,
      address: user.address || '',
    },
    items: [
      {
        description: `${subscription.plan} Plan`,
        quantity: 1,
        unitPrice: subscription.price,
        total: subscription.price,
      },
    ],
    subtotal: subscription.price,
    tax: subscription.price * 0.1, // 10% tax
    total: subscription.price * 1.1,
    currency: 'USD',
  }

  return invoice
}

// Payment processing
export async function processPayment(paymentDetails) {
  // Simulate payment processing
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        transactionId: `TXN-${Date.now()}`,
        amount: paymentDetails.amount,
        currency: paymentDetails.currency || 'USD',
        status: 'completed',
        timestamp: new Date().toISOString(),
      })
    }, 1000)
  })
}

// Subscription management
class SubscriptionManager {
  constructor() {
    this.subscriptions = new Map()
  }

  createSubscription(userId, planId) {
    const plan = subscriptionPlans[planId]
    if (!plan) throw new Error('Invalid plan')

    const subscription = {
      id: `SUB-${Date.now()}`,
      userId,
      planId,
      plan: plan.name,
      status: 'active',
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      price: plan.price,
      features: plan.features,
      limits: plan.limits,
    }

    this.subscriptions.set(subscription.id, subscription)
    return subscription
  }

  getSubscription(subscriptionId) {
    return this.subscriptions.get(subscriptionId)
  }

  getUserSubscriptions(userId) {
    return Array.from(this.subscriptions.values()).filter(
      (sub) => sub.userId === userId
    )
  }

  cancelSubscription(subscriptionId) {
    const subscription = this.subscriptions.get(subscriptionId)
    if (subscription) {
      subscription.status = 'cancelled'
      subscription.cancelledAt = new Date().toISOString()
    }
    return subscription
  }

  upgradeSubscription(subscriptionId, newPlanId) {
    const subscription = this.subscriptions.get(subscriptionId)
    const newPlan = subscriptionPlans[newPlanId]

    if (!subscription || !newPlan) return null

    subscription.planId = newPlanId
    subscription.plan = newPlan.name
    subscription.price = newPlan.price
    subscription.features = newPlan.features
    subscription.limits = newPlan.limits
    subscription.upgradedAt = new Date().toISOString()

    return subscription
  }
}

export const subscriptionManager = new SubscriptionManager()

// Revenue analytics
export function calculateRevenue(subscriptions) {
  const monthly = subscriptions
    .filter((sub) => sub.status === 'active')
    .reduce((sum, sub) => sum + sub.price, 0)

  const annual = monthly * 12

  return {
    monthly,
    annual,
    mrr: monthly, // Monthly Recurring Revenue
    arr: annual, // Annual Recurring Revenue
  }
}

// Churn rate calculation
export function calculateChurnRate(subscriptions, period = 'month') {
  const total = subscriptions.length
  const cancelled = subscriptions.filter((sub) => sub.status === 'cancelled').length

  return {
    total,
    cancelled,
    churnRate: total > 0 ? (cancelled / total) * 100 : 0,
    period,
  }
}

// Lifetime value calculation
export function calculateLTV(subscriptions) {
  const activeSubscriptions = subscriptions.filter((sub) => sub.status === 'active')

  if (activeSubscriptions.length === 0) return 0

  const avgRevenue = activeSubscriptions.reduce((sum, sub) => sum + sub.price, 0) / activeSubscriptions.length
  const avgLifetime = 12 // months

  return avgRevenue * avgLifetime
}

// Discount management
export function applyDiscount(price, discount) {
  if (discount.type === 'percentage') {
    return price * (1 - discount.value / 100)
  } else if (discount.type === 'fixed') {
    return Math.max(0, price - discount.value)
  }
  return price
}

// Coupon validation
export function validateCoupon(code, coupons) {
  const coupon = coupons.find((c) => c.code === code)

  if (!coupon) {
    return { valid: false, error: 'Invalid coupon code' }
  }

  if (coupon.expiresAt && new Date(coupon.expiresAt) < new Date()) {
    return { valid: false, error: 'Coupon has expired' }
  }

  if (coupon.maxUses && coupon.usedCount >= coupon.maxUses) {
    return { valid: false, error: 'Coupon has reached maximum uses' }
  }

  return {
    valid: true,
    discount: {
      type: coupon.discountType,
      value: coupon.discountValue,
    },
  }
}
