import { describe, expect, it } from 'vitest';
import { hmacSha1Hex, kiwifyAccessDays, kiwifyPlan, parseKiwifyOrder, verifyKiwifySignature } from './kiwify';

const body = JSON.stringify({ webhook_event_type: 'order_approved', order_id: 'abc', Customer: { email: 'A@B.com', full_name: 'Ana' } });

describe('kiwify webhook', () => {
  it('accepts a correct HMAC-SHA1 signature of the body', async () => {
    const signature = await hmacSha1Hex(body, 'token123');
    expect(await verifyKiwifySignature(body, signature, 'token123')).toBe(true);
  });

  it('rejects a signature made with another token or a missing one', async () => {
    const signature = await hmacSha1Hex(body, 'other');
    expect(await verifyKiwifySignature(body, signature, 'token123')).toBe(false);
    expect(await verifyKiwifySignature(body, null, 'token123')).toBe(false);
  });

  it('gives 365 days for the annual plan and 30 for the monthly plan', () => {
    expect(kiwifyAccessDays('anual')).toBe(365);
    expect(kiwifyAccessDays('mensal')).toBe(30);
  });

  it('identifies the plan by frequency, name, then R$ 47 / R$ 147 amount', () => {
    expect(kiwifyPlan({ frequency: 'yearly' })).toBe('anual');
    expect(kiwifyPlan({ names: ['DTFLEXPRO Mensal'] })).toBe('mensal');
    expect(kiwifyPlan({ amount: 147 })).toBe('anual');
    expect(kiwifyPlan({ amount: 47 })).toBe('mensal');
    expect(kiwifyPlan({ amount: 5 })).toBeNull();
  });

  it('extracts the customer email and name from order_approved', () => {
    const order = parseKiwifyOrder({ ...JSON.parse(body), Commissions: { charge_amount: 4700 } });
    expect(order).toMatchObject({ eventType: 'order_approved', orderId: 'abc', email: 'a@b.com', name: 'Ana', amount: 47, plan: 'mensal' });
  });
});

import { isKiwifyApproved, unwrapKiwifyPayload } from './kiwify';

describe('kiwify payload shapes', () => {
  it('reads an order wrapped in `order`', () => {
    const order = parseKiwifyOrder({ order: { webhook_event_type: 'order_approved', order_status: 'paid', order_id: 'X1', Customer: { email: 'A@B.com' } } });
    expect(order.orderId).toBe('X1');
    expect(order.email).toBe('a@b.com');
    expect(isKiwifyApproved(order)).toBe(true);
  });
  it('keeps top-level orders as they are', () => {
    expect(unwrapKiwifyPayload({ order_id: 'Y', order: 'ignored' }).order_id).toBe('Y');
  });
  it('rejects refunded or waiting orders', () => {
    expect(isKiwifyApproved({ eventType: 'order_approved', orderStatus: 'refunded' })).toBe(false);
    expect(isKiwifyApproved({ eventType: 'order_refunded', orderStatus: 'paid' })).toBe(false);
    expect(isKiwifyApproved({ eventType: 'billet_created', orderStatus: 'waiting_payment' })).toBe(false);
  });
});
