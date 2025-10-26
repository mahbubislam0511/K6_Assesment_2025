export const scenarios = {
  load_test: {
    executor: 'ramping-vus',
    startVUs: 0,
    stages: [
      { duration: '30s', target: 10 },
      { duration: '1m', target: 10 },
      { duration: '30s', target: 0 },
    ],
    exec: 'workflow',
  },
  stress_test: {
    executor: 'ramping-vus',
    startVUs: 0,
    stages: [
      { duration: '30s', target: 10 },
      { duration: '30s', target: 40 }, // push higher
      { duration: '30s', target: 80 },
      { duration: '30s', target: 0 },
    ],
    exec: 'workflow',
  },
  spike_test: {
    executor: 'constant-arrival-rate',
    rate: 200, // requests/sec for spike
    timeUnit: '1s',
    duration: '1m',
    exec: 'endpoint_attack',
  },
  soak_test: {
    executor: 'constant-vus',
    vus: 20,
    duration: '15m',
    exec: 'workflow',
  },
};