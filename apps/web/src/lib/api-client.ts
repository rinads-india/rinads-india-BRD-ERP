export async function apiClient<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, {
    ...init,
    headers: {
      'content-type': 'application/json',
      ...init?.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`BRD CAR WORLD API request failed: ${response.status}`);
  }

  return response.json() as Promise<T>;
}
