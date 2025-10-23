export type TrafficItem = { id: string; description: string; status: 'ok' | 'delay' };

export async function fetchTraffic(): Promise<TrafficItem[]> {
  // Stub: replace with real network call
  return Promise.resolve([
    { id: 't1', description: 'Roadworks on Main St', status: 'delay' }
  ]);
}
