export type Departure = { id: string; line: string; time: string };

export async function fetchDepartures(stopId: string): Promise<Departure[]> {
  // Stub: replace with real network call
  return Promise.resolve([
    { id: '1', line: 'A', time: '12:00' },
    { id: '2', line: 'B', time: '12:15' }
  ]);
}
