const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  'Content-Type': 'application/json',
};

/**
 * Build a JSON Netlify Function response with shared CORS headers.
 */
export function jsonResponse(statusCode, payload) {
  return {
    statusCode,
    headers: CORS_HEADERS,
    body: JSON.stringify(payload),
  };
}

/**
 * Enforce CORS preflight and expected HTTP method for Netlify Functions.
 */
export function guardMethod(event, allowedMethod) {
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers: CORS_HEADERS, body: '' };
  }

  if (event.httpMethod !== allowedMethod) {
    return jsonResponse(405, {
      success: false,
      error: `Method ${event.httpMethod} not allowed`,
    });
  }

  return null;
}

/**
 * Safely parse a JSON request body from a Netlify Function event.
 */
export function parseJsonBody(event) {
  if (!event.body) return {};
  try {
    const raw = event.isBase64Encoded
      ? Buffer.from(event.body, 'base64').toString('utf8')
      : event.body;
    return JSON.parse(raw);
  } catch {
    return {};
  }
}
