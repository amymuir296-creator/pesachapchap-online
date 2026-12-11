import { getTransactionStatus } from '../../server/daraja.js';
import { guardMethod, jsonResponse } from './_utils.js';

export async function handler(event) {
  const guard = guardMethod(event, 'GET');
  if (guard) return guard;

  const segments = (event.path || '').split('/').filter(Boolean);
  const lastSegment = segments[segments.length - 1] || '';
  const checkoutRequestId =
    lastSegment === 'mpesa-query' || lastSegment === 'query'
      ? event.queryStringParameters?.checkoutRequestId
      : decodeURIComponent(lastSegment);

  const transaction = await getTransactionStatus(checkoutRequestId);

  if (!transaction) {
    return jsonResponse(404, {
      success: false,
      status: 'NOT_FOUND',
      message: 'No transaction found for this CheckoutRequestID',
    });
  }

  return jsonResponse(200, {
    success: true,
    data: transaction,
  });
}
