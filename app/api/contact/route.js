const SITEVERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const DEFAULT_FORM_ENDPOINT =
  'https://c--35090d08-71c8-4bb1-86cf-86e94c6a308a-prod.lovable.cloud/functions/v1/form-submit/2bd640fa-22fc-4cc3-bd26-90864a650e04';

async function verifyTurnstile(token, ip) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    // Local development may run without keys; production must always verify.
    return process.env.NODE_ENV !== 'production';
  }
  if (!token) return false;

  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.append('remoteip', ip);

  const res = await fetch(SITEVERIFY_URL, { method: 'POST', body });
  if (!res.ok) return false;
  const data = await res.json();
  return data.success === true;
}

export async function POST(request) {
  let fields;
  try {
    fields = await request.json();
  } catch {
    return Response.json({ error: 'Invalid request.' }, { status: 400 });
  }

  const { 'cf-turnstile-response': token, ...submission } = fields || {};
  const ip = request.headers.get('cf-connecting-ip') || request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();

  if (!(await verifyTurnstile(token, ip))) {
    return Response.json({ error: 'Verification failed. Please try again.' }, { status: 400 });
  }

  const endpoint = process.env.CONTACT_FORM_ENDPOINT || DEFAULT_FORM_ENDPOINT;
  const upstream = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(submission),
  });

  if (!upstream.ok) {
    return Response.json({ error: 'Unable to send your message right now.' }, { status: 502 });
  }
  return Response.json({ ok: true });
}
