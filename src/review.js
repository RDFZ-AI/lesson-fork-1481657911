export async function review(answer) {
  try {
    const response = await fetch(import.meta.env.BASE_URL + 'api/review', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(answer),
      signal: AbortSignal.timeout(15000),
    });
    if (response.ok) {
      const { feedback } = await response.json();
      if (typeof feedback === 'string') return feedback;
    }
  } catch {
    // A static-only deployment or a disconnected classroom uses local feedback.
  }
  return null;
}
