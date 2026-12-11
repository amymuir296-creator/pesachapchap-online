/**
 * Shared CORS and HTTP method guard for Vercel Serverless Functions.
 */
export function handleRequestGuard(req, res, allowedMethod) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return true;
  }

  if (req.method !== allowedMethod) {
    res.status(405).json({
      success: false,
      error: `Method ${req.method} not allowed`,
    });
    return true;
  }

  return false;
}
