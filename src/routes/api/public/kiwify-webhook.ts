import { createFileRoute } from '@tanstack/react-router';
import { kiwifyAccessDays, parseKiwifyOrder, isKiwifyApproved, verifyKiwifySignature, type KiwifyPlan } from '@/lib/kiwify';

// Kiwify → Webhooks → evento "Compra aprovada" (order_approved).
// URL: https://dtflexpro.com/api/public/kiwify-webhook
// The token shown by Kiwify is stored in the KIWIFY_WEBHOOK_TOKEN secret.

function accessCode() {
  const bytes = crypto.getRandomValues(new Uint8Array(8));
  return Array.from(bytes, (value) => value.toString(36).toUpperCase()).join('').slice(0, 8);
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

async function sendWelcomeEmail(opts: { email: string; name: string; code: string; expiresAt: string; plan: KiwifyPlan; origin: string }) {
  const apiKey = process.env['RESEND_API_KEY'];
  if (!apiKey) throw new Error('missing_resend_key');
  const from = process.env['RESEND_FROM_EMAIL'] || 'DTFLEXPRO <onboarding@resend.dev>';
  const loginUrl = `${opts.origin}/login?email=${encodeURIComponent(opts.email)}&code=${encodeURIComponent(opts.code)}`;
  const planLabel = opts.plan === 'anual' ? 'Plano Anual' : 'Plano Mensal';
  const firstName = escapeHtml(opts.name.split(' ')[0] || 'cliente');
  const until = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeZone: 'America/Sao_Paulo' }).format(new Date(opts.expiresAt));
  const html = `<div style="background:#f4f4f5;padding:32px;font-family:Arial,sans-serif;color:#111"><div style="max-width:560px;margin:0 auto;background:#fff;border-radius:12px;padding:32px;border:1px solid #e4e4e7">
<p style="font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:#e50914;margin:0 0 8px">DTFLEXPRO · ${planLabel}</p>
<h1 style="font-size:26px;margin:0 0 12px">Bem-vindo, ${firstName}!</h1>
<p style="color:#52525b;line-height:1.6">Sua compra foi aprovada e seu acesso já está liberado. Para entrar, use os dados abaixo:</p>
<table style="width:100%;margin:20px 0;border-collapse:collapse"><tr><td style="padding:10px 0;color:#71717a">E-mail de login</td><td style="padding:10px 0;font-weight:700;text-align:right">${escapeHtml(opts.email)}</td></tr>
<tr><td style="padding:10px 0;color:#71717a">Código de acesso</td><td style="padding:10px 0;text-align:right"><span style="font-family:monospace;font-size:22px;letter-spacing:.15em;background:#111;color:#fff;padding:6px 12px;border-radius:6px">${opts.code}</span></td></tr></table>
<a href="${loginUrl}" style="display:inline-block;background:#e50914;color:#fff;text-decoration:none;padding:14px 22px;border-radius:8px;font-weight:700">Entrar na plataforma</a>
<p style="font-size:13px;color:#71717a;margin-top:24px">Acesso válido até ${until}. Guarde este e-mail.</p></div></div>`;
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from, to: [opts.email], subject: 'Seu acesso DTFLEXPRO está liberado', html }),
  });
  if (!response.ok) throw new Error(`Resend ${response.status}: ${(await response.text()).slice(0, 300)}`);
}

async function log(db: any, eventType: string, success: boolean, request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || request.headers.get('cf-connecting-ip') || 'unknown';
  await db.from('security_logs').insert({ event_type: eventType, success, ip, user_agent: request.headers.get('user-agent') || 'unknown' });
}

export const Route = createFileRoute('/api/public/kiwify-webhook')({
  staticData: { sitemap: false },
  server: {
    handlers: {
      POST: async ({ request }) => {
        const token = process.env['KIWIFY_WEBHOOK_TOKEN'];
        if (!token) return new Response('Webhook not configured', { status: 503 });

        const rawBody = await request.text();
        if (rawBody.length > 200_000) return new Response('Payload too large', { status: 413 });
        const signature = new URL(request.url).searchParams.get('signature');
        const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
        const db = supabaseAdmin as any;

        if (!(await verifyKiwifySignature(rawBody, signature, token))) {
          await log(db, 'kiwify_webhook_invalid_signature', false, request);
          return new Response('Invalid signature', { status: 401 });
        }

        const payload = JSON.parse(rawBody);
        const order = parseKiwifyOrder(payload);
        if (!isKiwifyApproved(order)) {
          // Record only the event name, status and top-level field names (no customer data) for diagnosis.
          const clean = (value: string) => value.toLowerCase().replace(/[^a-z0-9_]/g, '').slice(0, 30) || 'none';
          const keys = payload && typeof payload === 'object' ? Object.keys(payload).slice(0, 8).map(clean).join('.') : 'none';
          await log(db, `kiwify_webhook_ignored:${clean(order.eventType)}:${clean(order.orderStatus)}:${keys}`.slice(0, 200), true, request);
          return Response.json({ received: true, ignored: order.eventType || 'unknown_event' });
        }
        if (!order.orderId || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(order.email) || order.email.length > 254) {
          await log(db, 'kiwify_webhook_missing_identity', false, request);
          return Response.json({ received: true, ignored: 'missing_order_or_email' });
        }
        if (!order.plan) {
          await log(db, 'kiwify_webhook_unknown_plan', false, request);
          return Response.json({ received: true, ignored: 'not_a_plan' });
        }

        const eventId = `kiwify:${order.orderId}`;
        const { data: prior } = await db.from('payment_webhook_events').select('status, attempts').eq('event_id', eventId).eq('environment', 'live').maybeSingle();
        if (prior?.status === 'processed') return Response.json({ received: true, duplicate: true });
        await db.from('payment_webhook_events').upsert({
          event_id: eventId, environment: 'live', event_type: 'kiwify.order_approved', status: 'processing',
          attempts: Number(prior?.attempts ?? 0) + 1, last_error: null, updated_at: new Date().toISOString(),
        }, { onConflict: 'event_id,environment' });

        try {
          const { data: payment } = await db.from('payments').select('entitlement_status, email_delivery_status, access_id').eq('stripe_session_id', eventId).maybeSingle();
          let access: { id: string; code: string; expiresAt: string } | null = null;

          if (payment?.entitlement_status !== 'granted') {
            const { data: existing } = await db.from('user_access')
              .select('id, access_code, expires_at, device_limit, phone')
              .eq('email', order.email).order('created_at', { ascending: false }).limit(1).maybeSingle();
            const code = existing?.access_code || accessCode();
            const currentExpiry = existing?.expires_at ? new Date(existing.expires_at).getTime() : 0;
            const expiresAt = new Date(Math.max(Date.now(), currentExpiry) + kiwifyAccessDays(order.plan) * 86_400_000).toISOString();
            const values = {
              email: order.email, access_code: code, status: 'active', expires_at: expiresAt, plan_code: order.plan,
              device_limit: existing?.device_limit ?? 1, is_trial: false, cancel_at_period_end: false,
              phone: existing?.phone || order.phone,
            };
            let accessId = existing?.id as string | undefined;
            if (accessId) {
              const { error } = await db.from('user_access').update(values).eq('id', accessId);
              if (error) throw error;
            } else {
              const { data: inserted, error } = await db.from('user_access').insert(values).select('id').single();
              if (error) throw error;
              accessId = inserted.id;
            }
            const { error: payError } = await db.from('payments').upsert({
              email: order.email, stripe_session_id: eventId, amount: order.amount, status: 'paid', environment: 'live',
              payment_kind: 'kiwify', price_id: `dtflexpro_${order.plan}_kiwify`, access_id: accessId,
              entitlement_status: 'granted', updated_at: new Date().toISOString(),
            }, { onConflict: 'stripe_session_id' });
            if (payError) throw payError;
            access = { id: accessId!, code, expiresAt };
          }

          if (payment?.email_delivery_status !== 'sent') {
            if (!access) {
              const { data: row } = await db.from('user_access').select('id, access_code, expires_at').eq('id', payment?.access_id).maybeSingle();
              if (row) access = { id: row.id, code: row.access_code, expiresAt: row.expires_at };
            }
            if (access) {
              try {
                await sendWelcomeEmail({ email: order.email, name: order.name, code: access.code, expiresAt: access.expiresAt, plan: order.plan, origin: new URL(request.url).origin });
                await db.from('payments').update({ email_delivery_status: 'sent', email_delivery_error: null }).eq('stripe_session_id', eventId);
              } catch (emailError) {
                console.error('Kiwify welcome email failed', emailError);
                await db.from('payments').update({ email_delivery_status: 'failed', email_delivery_error: String(emailError instanceof Error ? emailError.message : emailError).slice(0, 500) }).eq('stripe_session_id', eventId);
              }
            }
          }

          await db.from('payment_webhook_events').update({ status: 'processed', completed_at: new Date().toISOString(), updated_at: new Date().toISOString() }).eq('event_id', eventId).eq('environment', 'live');
          await log(db, 'kiwify_webhook_access_granted', true, request);
          return Response.json({ received: true });
        } catch (error) {
          console.error('Kiwify webhook error', error);
          await db.from('payment_webhook_events').update({ status: 'failed', last_error: String(error instanceof Error ? error.message : error).slice(0, 500), updated_at: new Date().toISOString() }).eq('event_id', eventId).eq('environment', 'live');
          return new Response('Processing error', { status: 500 });
        }
      },
    },
  },
});
