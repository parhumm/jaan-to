import Stripe from 'stripe';
import { v4 as uuidv4 } from 'uuid';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2023-08-16',
});

export async function createCheckoutSession(planId, userId) {
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: [{
      price: planId,
      quantity: 1,
    }],
    mode: 'subscription',
    success_url: `${process.env.FRONTEND_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.FRONTEND_URL}/cancel`,
    metadata: { userId },
  });
  return session;
}

export async function handleSubscriptionCreation(sessionId) {
  const session = await stripe.checkout.sessions.retrieve(sessionId);
  return {
    customerId: session.customer,
    subscriptionId: session.subscription,
    status: session.payment_status,
  };
}

export async function cancelSubscription(subscriptionId) {
  await stripe.subscriptions.update(subscriptionId, {
    cancel_at_period_end: true,
  });
  return { success: true };
}

export async function getSubscriptionStatus(subscriptionId) {
  const subscription = await stripe.subscriptions.retrieve(subscriptionId);
  return {
    status: subscription.status,
    currentPeriodEnd: subscription.current_period_end,
  };
}