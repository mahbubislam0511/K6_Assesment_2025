import http from 'k6/http';
import { check } from 'k6';
import { BASE_URL } from './config.js';

export function login(email, password) {
  const url = `${BASE_URL}/log_in`;
  const payload = JSON.stringify({ email, password });
  const params = { headers: { 'Content-Type': 'application/json' } };
  const res = http.post(url, payload, params);
  check(res, { 'login status 200': r => r.status === 200 });
  const body = res.json();
  // assume token is in body.token (adjust according to API)
  return body.token || body.access_token || null;
}