export type AnalyticsReport = { metric: string; value: number };

export async function fetchAnalytics(): Promise<AnalyticsReport[]> {
  // Stub: replace with real network call
  return Promise.resolve([
    { metric: 'on-time', value: 92 },
    { metric: 'avg-wait', value: 5 }
  ]);
}
