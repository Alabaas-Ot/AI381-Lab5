# Deployment Cost Comparison

## Azure Kubernetes Service (AKS)
A continuously running AKS cluster has ongoing costs for worker
nodes, disks, networking, and monitoring. A small demonstration
cluster may start around $70-$150/month depending on region,
VM size, and operating hours. This is an illustrative estimate,
not a live Azure quote.

## Azure Container Apps
Consumption-based Azure Container Apps can scale to zero when
idle, reducing compute costs for workloads with intermittent use.
Costs still depend on requests, CPU, memory, networking, and logs.

## Lab decision
This lab uses local Minikube to avoid cloud charges while
demonstrating Kubernetes deployment, monitoring, and scaling.

Actual Azure prices vary by region and configuration.
