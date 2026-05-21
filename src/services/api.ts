// Simulates network delay
const simulateDelay = (ms: number = 800): Promise<void> =>
  new Promise(resolve => setTimeout(resolve, ms));

// Simulates occasional errors (5% chance)
const simulateError = (errorRate: number = 0.05): void => {
  if (Math.random() < errorRate) {
    throw new Error('Simulated API error');
  }
};

// Generic fetch simulation
export async function mockFetch<T>(data: T, delay?: number): Promise<T> {
  await simulateDelay(delay);
  simulateError();
  return structuredClone(data);
}

// Simulates a loading progress
export async function simulateProgress(
  onProgress: (progress: number) => void,
  totalDuration: number = 3000,
  steps: number = 20
): Promise<void> {
  const stepDuration = totalDuration / steps;
  for (let i = 1; i <= steps; i++) {
    await simulateDelay(stepDuration);
    onProgress(Math.round((i / steps) * 100));
  }
}
