let mockCreate = jest.fn();
let mockRetrieve = jest.fn();
let mockSubscriptionsUpdate = jest.fn();
let mockSubscriptionsRetrieve = jest.fn();

jest.mock('stripe', () => {
  return function() {
    return {
      checkout: {
        sessions: {
          create: mockCreate,
          retrieve: mockRetrieve,
        }
      },
      subscriptions: {
        update: mockSubscriptionsUpdate,
        retrieve: mockSubscriptionsRetrieve,
      }
    };
  };
});

import { createCheckoutSession, handleSubscriptionCreation, cancelSubscription, getSubscriptionStatus } from '../scripts/stripe-integration.mjs';

describe('Stripe Integration', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('createCheckoutSession', () => {
    it('should create a checkout session', async () => {
      mockCreate.mockResolvedValue({ id: 'test-session-id' });
      
      const session = await createCheckoutSession('price_123', 'user-456');
      expect(session.id).toBe('test-session-id');
    });
  });

  describe('handleSubscriptionCreation', () => {
    it('should retrieve a session', async () => {
      mockRetrieve.mockResolvedValue({ customer: 'cus_123', subscription: 'sub_456', payment_status: 'paid' });
      
      const result = await handleSubscriptionCreation('test-session-id');
      expect(result).toEqual({
        customerId: 'cus_123',
        subscriptionId: 'sub_456',
        status: 'paid'
      });
    });
  });

  // Additional tests for cancelSubscription and getSubscriptionStatus
});