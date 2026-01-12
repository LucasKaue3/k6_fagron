import http from 'k6/http';
import { check, sleep } from 'k6';
import { endpoints } from '../helpers/endpoints.js';

export const options = {
  stages: [
    { duration: '10s', target: 10 },
    { duration: '20s', target: 10 },
    { duration: '10s', target: 0 },
  ],
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<800'],
  },
};

export default function () {
  const res = http.get(endpoints.posts);

  check(res, {
    'status 200': (r) => r.status === 200,
    'resposta <= 800ms': (r) => r.timings.duration <= 800,
  });

  sleep(1);
}
