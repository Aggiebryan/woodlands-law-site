import assert from 'node:assert/strict';
import worker from '../dist/worker/index.js';

// Clio is replaced here. No lead leaves this machine.
let sent = [];
let clioStatus = 201;
globalThis.fetch = async (url, options) => { sent.push({ url: String(url), body: JSON.parse(options.body) }); return new Response('{}', { status: clioStatus }); };
const errors = [];
console.error = (...parts) => errors.push(parts.join(' '));
const env = { CLIO_LEAD_TOKEN: 'test-token', ASSETS: { fetch: async () => new Response('static page') } };
const lead = { first_name: 'Test', last_name: 'Person', email: 'test@example.com', phone: '8325550100', matter_type: 'insurance', county: '', opposing_parties: 'Example Insurance', summary_of_issue: 'Roof claim denied.' };
const call = (body = lead, { origin = 'https://test.invalid', method = 'POST', type = 'application/json', using = env } = {}) =>
  worker.fetch(new Request('https://test.invalid/api/intake', { method, headers: { Origin: origin, 'Content-Type': type }, body: method === 'GET' ? undefined : typeof body === 'string' ? body : JSON.stringify(body) }), using);

assert.equal((await call()).status, 200);
assert.equal(sent[0].url, 'https://grow.clio.com/inbox_leads');
assert.equal(sent[0].body.inbox_lead_token, 'test-token');
assert.deepEqual(sent[0].body.inbox_lead, {
  from_first: 'Test', from_last: 'Person', from_email: 'test@example.com', from_phone: '8325550100',
  from_message: 'Matter type: insurance\nOpposing parties: Example Insurance\nSummary: Roof claim denied.',
  referring_url: 'https://test.invalid/schedule', from_source: 'Woodlands Law website',
});

sent = [];
assert.equal((await call(lead, { origin: 'https://evil.invalid' })).status, 403);
assert.equal((await call(lead, { method: 'GET' })).status, 405);
assert.equal((await call(lead, { type: 'text/plain' })).status, 415);
assert.equal((await call('not json')).status, 400);
assert.equal((await call('null')).status, 400);
assert.equal((await call({ ...lead, last_name: '' })).status, 400);
assert.equal((await call({ ...lead, summary_of_issue: 'x'.repeat(60000) })).status, 413);
assert.equal((await call(lead, { using: { ...env, CLIO_LEAD_TOKEN: undefined } })).status, 503);
assert.equal((await call(lead, { using: { ...env, INTAKE_LIMIT: { limit: async () => ({ success: false }) } } })).status, 429);
assert.equal(sent.length, 0);

clioStatus = 401;
assert.equal((await call()).status, 502);
assert.ok(errors.length && !errors.some(line => /Roof|Person|test-token|8325550100/.test(line)));
console.log('Intake to Clio checks passed.');
