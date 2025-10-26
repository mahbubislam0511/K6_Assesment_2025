import http from 'k6/http';
import { check } from 'k6';
import { BASE_URL } from './config.js';

export function getTopics(token, params = {}) {
  const url = `${BASE_URL}/topics`;
  const headers = { Authorization: `Bearer ${token}` };
  const res = http.get(url, { headers });
  check(res, { 'GET /topics 200': r => r.status === 200 });
  return res;
}

export function enroll(token, payload) {
  const url = `${BASE_URL}/enroll`;
  const res = http.post(url, JSON.stringify(payload), { headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }});
  check(res, { 'POST /enroll 200|201': r => r.status === 200 || r.status === 201 });
  return res;
}

export function updateProgress(token, payload) {
  const url = `${BASE_URL}/courses/update_progress`;
  const res = http.post(url, JSON.stringify(payload), { headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }});
  check(res, { 'POST /courses/update_progress 200': r => r.status === 200 });
  return res;
}

export function markQuizComplete(token, course_id, section_index) {
  const url = `${BASE_URL}/courses/${encodeURIComponent(course_id)}/sections/${encodeURIComponent(section_index)}/quiz-complete`;
  const res = http.post(url, null, { headers: { Authorization: `Bearer ${token}` }});
  check(res, { 'POST quiz-complete 200': r => r.status === 200 || r.status === 204 });
  return res;
}

export function getCourses(token) {
  const url = `${BASE_URL}/courses`;
  const res = http.get(url, { headers: { Authorization: `Bearer ${token}` }});
  check(res, { 'GET /courses 200': r => r.status === 200 });
  return res;
}