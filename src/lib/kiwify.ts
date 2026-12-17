// Browser-safe helpers for the Kiwify purchase webhook (Web Crypto only).
import { PAYMENT_CATALOG } from './payment-catalog';

export type KiwifyPlan = 'mensal' | 'anual';

export type KiwifyOrder = {
  eventType: string;
  orderId: string;
  orderStatus: string;
  email: string;
  name: string;
  phone: string | null;
  amount: number;
  plan: KiwifyPlan | null;
};

function toHex(buffer: ArrayBuffer) {
  return Array.from(new Uint8Array(buffer), (b) => b.toString(16).padStart(2, '0')).join('');
}

export async function hmacSha1Hex(message: string, token: string) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(token), { name: 'HMAC', hash: 'SHA-1' }, false, ['sign']);
  return toHex(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(message)));
}

function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/** Kiwify signs the JSON body with HMAC-SHA1 (hex) and sends it as ?signature=. */
export async function verifyKiwifySignature(rawBody: string, signature: string | null, token: string) {
  const provided = String(signature ?? '').trim().toLowerCase();
  if (!token || !/^[0-9a-f]{40}$/.test(provided)) return false;
  const candidates = [rawBody];
  try {
    const normalized = JSON.stringify(JSON.parse(rawBody));
    if (normalized !== rawBody) candidates.push(normalized);
  } catch {
    return false;
  }
  for (const candidate of candidates) {
    if (safeEqual(await hmacSha1Hex(candidate, token), provided)) return true;
  }
  return false;
}

/** Plan from the Kiwify subscription frequency, then names, then charged amount (R$). */
export function kiwifyPlan(input: { frequency?: string; names?: string[]; amount?: number }): KiwifyPlan | null {
  const frequency = String(input.frequency ?? '').toLowerCase();
  if (/year|annual|anual/.test(frequency)) return 'anual';
  if (/month|mensal/.test(frequency)) return 'mensal';
  const names = (input.names ?? []).join(' ').toLowerCase();
  if (/anual|annual|yearly|12 meses/.test(names)) return 'anual';
  if (/mensal|monthly|30 dias/.test(names)) return 'mensal';
  const amount = Number(input.amount ?? 0);
  if (amount >= 100) return 'anual';
  if (amount >= 20) return 'mensal';
  return null;
}

export function kiwifyAccessDays(plan: KiwifyPlan) {
  return plan === 'anual' ? PAYMENT_CATALOG.dtflexpro_anual_pix.accessDays : PAYMENT_CATALOG.dtflexpro_mensal_pix.accessDays;
}

/** Kiwify may send the order at the top level or wrapped in `order`/`data`. */
export function unwrapKiwifyPayload(payload: any): any {
  let current = payload;
  for (let depth = 0; depth < 3; depth += 1) {
    if (current && typeof current === 'object' && !current.order_id && !current.webhook_event_type) {
      const inner = current.order ?? current.Order ?? current.data ?? current.payload;
      if (inner && typeof inner === 'object') { current = inner; continue; }
    }
    break;
  }
  return current ?? {};
}

const PAID_STATUSES = new Set(['paid', 'approved', 'completed', 'complete']);

/** True for an approved, paid purchase (event name or status may be absent on some Kiwify sends). */
export function isKiwifyApproved(order: Pick<KiwifyOrder, 'eventType' | 'orderStatus'>) {
  const approvedEvent = order.eventType === 'order_approved' || order.eventType === 'compra_aprovada';
  if (order.orderStatus) return PAID_STATUSES.has(order.orderStatus) && (approvedEvent || !order.eventType);
  return approvedEvent;
}

export function parseKiwifyOrder(rawPayload: any): KiwifyOrder {
  const payload = unwrapKiwifyPayload(rawPayload);
  const customer = payload?.Customer ?? payload?.customer ?? {};
  const product = payload?.Product ?? payload?.product ?? {};
  const subscription = payload?.Subscription ?? payload?.subscription ?? {};
  const commissions = payload?.Commissions ?? payload?.commissions ?? {};
  const cents = Number(commissions.charge_amount ?? commissions.product_base_price ?? 0);
  const amount = Number.isFinite(cents) ? cents / 100 : 0;
  return {
    eventType: String(payload?.webhook_event_type ?? rawPayload?.webhook_event_type ?? rawPayload?.event ?? '').trim().toLowerCase(),
    orderId: String(payload?.order_id ?? payload?.order_ref ?? '').trim(),
    orderStatus: String(payload?.order_status ?? '').toLowerCase(),
    email: String(customer.email ?? '').trim().toLowerCase(),
    name: String(customer.full_name ?? customer.first_name ?? '').trim().slice(0, 120),
    phone: customer.mobile ? String(customer.mobile).slice(0, 30) : null,
    amount,
    plan: kiwifyPlan({
      frequency: subscription?.plan?.frequency,
      names: [subscription?.plan?.name, product.product_name, payload?.product_name].filter(Boolean),
      amount,
    }),
  };
}
