import { boundedBody, type Env } from './blog';

type IntakeEnv = Env & {
  CLIO_LEAD_TOKEN?: string;
  INTAKE_LIMIT?: { limit(options: { key: string }): Promise<{ success: boolean }> };
};
const json = (data: unknown, status = 200) => Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });
const sameSite = (request: Request) => request.headers.get('Origin') === new URL(request.url).origin && request.headers.get('Sec-Fetch-Site') !== 'cross-site';

// Everything the lead has no field of its own for goes into the message, in this order.
const details: [string, string][] = [
  ['matter_type', 'Matter type'],
  ['urgency_level', 'Urgency'],
  ['county', 'County'],
  ['incident_date', 'Incident date'],
  ['company_name', 'Company'],
  ['opposing_parties', 'Opposing parties'],
  ['preferred_contact_method', 'Preferred contact'],
  ['language_preference', 'Language'],
  ['referral_source', 'Heard about us'],
  ['summary_of_issue', 'Summary'],
  ['damages_description', 'Damages'],
];

// Copies a website intake to the Leads page in Clio Grow.
// https://docs.developers.clio.com/guides/clio-grow/lead-inbox-api/
export async function handleIntake(request: Request, env: IntakeEnv): Promise<Response | null> {
  const url = new URL(request.url);
  if (url.pathname !== '/api/intake') return null;
  if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
  if (!sameSite(request)) return json({ error: 'This request must come from the website.' }, 403);
  if (!request.headers.get('Content-Type')?.startsWith('application/json')) return json({ error: 'Expected JSON' }, 415);
  if (!env.CLIO_LEAD_TOKEN) return json({ error: 'Clio is not connected.' }, 503);
  const visitor = request.headers.get('CF-Connecting-IP') || 'unknown';
  if (env.INTAKE_LIMIT && !(await env.INTAKE_LIMIT.limit({ key: visitor })).success) return json({ error: 'Too many requests' }, 429);
  const bytes = await boundedBody(request, 50000);
  if (!bytes) return json({ error: 'Request is too large' }, 413);
  let input: Record<string, unknown> | null;
  try { input = JSON.parse(new TextDecoder().decode(bytes)); } catch { return json({ error: 'Invalid request' }, 400); }
  const value = (key: string) => typeof input?.[key] === 'string' ? (input[key] as string).trim() : '';
  const message = details.filter(([key]) => value(key)).map(([key, label]) => `${label}: ${value(key)}`).join('\n');
  if (!value('first_name') || !value('last_name') || !value('summary_of_issue')) return json({ error: 'Missing required fields' }, 400);

  // Log the outcome only. Intake answers are confidential and must not reach the logs.
  try {
    const response = await fetch('https://grow.clio.com/inbox_leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        inbox_lead_token: env.CLIO_LEAD_TOKEN,
        inbox_lead: {
          from_first: value('first_name'),
          from_last: value('last_name'),
          from_email: value('email') || undefined,
          from_phone: value('phone') || undefined,
          from_message: message,
          referring_url: `${url.origin}/schedule`,
          from_source: 'Woodlands Law website',
        },
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (response.ok) return json({ ok: true });
    console.error('Clio lead was not accepted', response.status);
  } catch (error) {
    console.error('Clio lead request failed', (error as Error).name);
  }
  return json({ error: 'Clio did not accept the lead.' }, 502);
}
