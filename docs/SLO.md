# Churn API Service Level Objectives

## Service objectives

| Indicator | Objective |
|---|---:|
| /predict success rate | >= 99% |
| /predict p95 latency | < 300 ms |

## Measurement

Prometheus collects HTTP request counters and request duration
histograms from the FastAPI /metrics endpoint.

## Alerting

The PrometheusRule resource defines:
- ChurnPredictionSuccessRateLow: success rate below 99% for 5 minutes.
- ChurnPredictionP95LatencyHigh: p95 latency above 300 ms for 5 minutes.

## Load testing

The k6 scenario is defined in load-test/k6.js.
It gradually increases virtual users to 40 and checks:
- HTTP request failure rate below 1%.
- p95 request duration below 300 ms.

## Current status

The dashboard JSON, ConfigMap, and alert rules are prepared.
Grafana and Prometheus Operator are currently scaled down, so
live dashboard and alert evaluation have not been verified.
