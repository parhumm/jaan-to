import { createCheckoutSession, handleSubscriptionCreation, cancelSubscription, getSubscriptionStatus } from '../scripts/stripe-integration.mjs';

describe('Stripe Integration', () => {
  beforeEach(() => {
    jest.resetModules();
  });

  describe('createCheckoutSession', () => {
    it('should create a checkout session', async () => {
      const mockStripe = {
        checkout: {
          sessions: {
            create: jest.fn().mockResolvedValue({ id: 'test-session-id' })
          }
        }
      };
      
      jest.mock('stripe', () => () => mockStripe);
      
      const session = await createCheckoutSession('price_123', 'user-456');
      expect(session.id).toBe('test-session-id');
    });
  });

  describe('handleSubscriptionCreation', () => {
    it('should retrieve a session', async () => {
      const mockStripe = {
        checkout: {
          sessions: {
            retrieve: jest.fn().mockResolvedValue({ customer: 'cus_123', subscription: 'sub_456' })
          }
        }
      };
      
      jest.mock('stripe', () => () => mockStripe);
      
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