const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const source = fs.readFileSync(require.resolve('../src/classic/core.js'), 'utf8');
const policy = source.slice(source.indexOf('const SESSION_REFRESH_COOLDOWN_MS'), source.indexOf('const $='));
function sessionPolicy({fetch, refreshSession}){
 let now = 0;
 const env = {
  fetch, URL, Request, Response, crypto, TextEncoder, DOMException, navigator: {onLine: true}, offlineTransportBlocked: false,
  SB_URL: 'https://test.supabase.co', Date: {now: () => now, parse: Date.parse},
  supabase: {createClient: () => ({auth: {refreshSession}})}, SB_KEY: 'test',
 };
 const api = vm.runInNewContext(policy + '\n({sessionTransport,readWithSession})', env);
 return {...api, advance: delay => {now += delay;}};
}

test('rate limited refresh requests wait while sign-ins remain available', async () => {
 let calls = 0;
 const api = sessionPolicy({fetch: async () => {
  calls++;
  return new Response('rate limited', {status: 429, headers: {'Retry-After': '90'}});
 }});
 const endpoint = 'https://test.supabase.co/auth/v1/token?grant_type=';
 assert.equal((await api.sessionTransport(endpoint + 'refresh_token')).status, 429);
 await api.sessionTransport(endpoint + 'refresh_token');
 assert.equal(calls, 1);
 await api.sessionTransport(endpoint + 'password');
 assert.equal(calls, 2);
 api.advance(90000);
 await api.sessionTransport(endpoint + 'refresh_token');
 assert.equal(calls, 3);
});

test('data reads coalesce renewal, preserve errors on failure, and recover after cooldown', async () => {
 let renewals = 0, retries = 0;
 const expired = {error: {message: 'JWT expired'}};
 const api = sessionPolicy({refreshSession: async () => {
  renewals++;
  return renewals === 1 ? {error: {status: 429}} : {data: {session: {user: {id: 'demo'}}}};
 }});
 const read = () => Promise.resolve(++retries < 5 ? expired : {data: ['ok']});
 await Promise.all([api.readWithSession(read, 'demo'), api.readWithSession(read, 'demo')]);
 assert.equal(await api.readWithSession(read, 'demo'), expired);
 assert.equal(renewals, 1);
 api.advance(60000);
 assert.deepEqual(await api.readWithSession(read, 'demo'), {data: ['ok']});
 assert.equal(renewals, 2);
});
