const GAS_URL = 'https://script.google.com/macros/s/AKfycbxy586jseanAduPd9DY3tDpUXO0B0jiMt0OkkmZn7oaqqJ5MiXImF3Jg7MRCEdCnU1L/exec';

export async function handler(event) {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 200, body: 'ok' };
  }

  try {
    await fetch(GAS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: event.body || '{}',
      redirect: 'follow',
    });
  } catch (err) {
    console.error('Relay error:', err);
  }

  return { statusCode: 200, body: 'ok' };
}
