export const BASE_URL = __ENV.BASE_URL || 'https://api.polanji.com';
export const RUN_ID = `${__ENV.K6_RUNID_PREFIX || 'run'}-${Date.now()}`;
export const INFLUX_HOST = __ENV.INFLUX_HOST || 'http://localhost:8086';