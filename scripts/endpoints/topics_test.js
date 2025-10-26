import { sleep } from 'k6';
import { login } from '../common/auth.js';
import { getTopics } from '../common/apiClient.js';

export let options = {
  // override depending on scenario from CLI or run wrapper
  vus: 5,
  duration: '1m',
  thresholds: {
    'http_req_duration': ['p(95)<500'], // example
    'http_req_failed': ['rate<0.01'],
  },
  // add other properties if needed
};

export default function () {
  const token = login(__ENV.K6_USER_EMAIL, __ENV.K6_PASSWORD);
  const res = getTopics(token);
  // optional response processing
  sleep(1);
}