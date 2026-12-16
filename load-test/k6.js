import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 5 },
    { duration: '1m', target: 20 },
    { duration: '30s', target: 40 },
    { duration: '30s', target: 0 },
  ],
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<300'],
  },
};

const payload = JSON.stringify({
  tenure_months: 12,
  monthly_charges: 85.5,
  contract: 'month-to-month',
  internet_service: 'fiber',
  support_calls: 3,
});

export default function () {
  const response = http.post(`${__ENV.API_URL}/predict`, payload, {
    headers: { 'Content-Type': 'application/json' },
  });
  check(response, {
    'prediction returns 200': (r) => r.status === 200,
    'prediction has probability': (r) => {
      try {
        return typeof r.json('churn_probability') === 'number';
      } catch (_) {
        return false;
      }
    },
  });
  sleep(1);
}
