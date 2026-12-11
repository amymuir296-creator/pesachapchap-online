import { handleDarajaCallback } from '../../server/daraja.js';
import { guardMethod, jsonResponse, parseJsonBody } from './_utils.js';

export async function handler(event) {
  const guard = guardMethod(event, 'POST');
  if (guard) return guard;

  try {
    handleDarajaCallback(parseJsonBody(event));
    return jsonResponse(200, {
      ResultCode: 0,
      ResultDesc: 'Callback received and processed successfully',
    });
  } catch (error) {
    console.error('Error handling Safaricom callback:', error.message);
    return jsonResponse(500, {
      ResultCode: 1,
      ResultDesc: 'Callback processing error',
    });
  }
}
