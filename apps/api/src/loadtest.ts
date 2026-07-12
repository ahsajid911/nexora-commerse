#!/usr/bin/env node

const API_BASE = process.env["API_URL"] ?? "http://localhost:4000";
const CONCURRENT = Number(process.env["CONCURRENT"] ?? "10");
const REQUESTS = Number(process.env["REQUESTS"] ?? "100");

interface TestResult {
  endpoint: string;
  totalRequests: number;
  successful: number;
  failed: number;
  avgResponseTime: number;
  p95ResponseTime: number;
  requestsPerSecond: number;
}

async function measureEndpoint(
  endpoint: string,
  method: string = "GET",
): Promise<TestResult> {
  const times: number[] = [];
  let successful = 0;
  let failed = 0;

  const startTime = Date.now();

  const makeRequest = async (): Promise<void> => {
    const reqStart = Date.now();
    try {
      const res = await fetch(`${API_BASE}${endpoint}`, {
        method,
        headers: { "Content-Type": "application/json" },
      });

      if (res.ok) {
        successful++;
      } else {
        failed++;
      }
    } catch {
      failed++;
    } finally {
      times.push(Date.now() - reqStart);
    }
  };

  // Run requests in batches
  for (let i = 0; i < REQUESTS; i += CONCURRENT) {
    const batch = Math.min(CONCURRENT, REQUESTS - i);
    await Promise.all(Array.from({ length: batch }, makeRequest));
  }

  const totalTime = Date.now() - startTime;
  times.sort((a, b) => a - b);

  return {
    endpoint,
    totalRequests: REQUESTS,
    successful,
    failed,
    avgResponseTime: Math.round(times.reduce((a, b) => a + b, 0) / times.length),
    p95ResponseTime: times[Math.floor(times.length * 0.95)] ?? 0,
    requestsPerSecond: Math.round((REQUESTS / totalTime) * 1000),
  };
}

async function runLoadTests(): Promise<void> {
  console.log(`\nLoad Test Results (${REQUESTS} requests, ${CONCURRENT} concurrent)\n`);
  console.log("─".repeat(80));

  const endpoints = [
    "/api/v1/health",
    "/api/v1/products?limit=10",
    "/api/v1/categories",
    "/api/v1/cms/posts?limit=5",
  ];

  const results: TestResult[] = [];

  for (const endpoint of endpoints) {
    process.stdout.write(`Testing ${endpoint}... `);
    const result = await measureEndpoint(endpoint);
    results.push(result);
    console.log("done");
  }

  console.log("\n");
  console.log(
    "Endpoint".padEnd(40) +
    "Reqs".padStart(6) +
    "OK".padStart(6) +
    "Fail".padStart(6) +
    "Avg(ms)".padStart(8) +
    "P95(ms)".padStart(8) +
    "RPS".padStart(6),
  );
  console.log("─".repeat(80));

  for (const r of results) {
    console.log(
      r.endpoint.padEnd(40) +
      String(r.totalRequests).padStart(6) +
      String(r.successful).padStart(6) +
      String(r.failed).padStart(6) +
      String(r.avgResponseTime).padStart(8) +
      String(r.p95ResponseTime).padStart(8) +
      String(r.requestsPerSecond).padStart(6),
    );
  }

  console.log("─".repeat(80));
  console.log("\nLoad test complete.");
}

runLoadTests().catch(console.error);
