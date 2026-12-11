import { initiateSTKPush } from '../../server/daraja.js';
import { guardMethod, jsonResponse, parseJsonBody } from './_utils.js';

export async function handler(event) {
  const guard = guardMethod(event, 'POST');
  if (guard) return guard;

  try {
    const { phone, amount, accountReference, transactionDesc } = parseJsonBody(event);

    if (!phone) {
      return jsonResponse(400, { success: false, error: 'Phone number is required.' });
    }

    if (!amount || Number(amount) <= 0) {
      return jsonResponse(400, { success: false, error: 'Valid payment amount is required.' });
    }

    const result = await initiateSTKPush({
      phone,
      amount,
      accountReference: accountReference || 'Tala Loan',
      transactionDesc: transactionDesc || 'Processing Fee',
    });

    return jsonResponse(200, {
      success: true,
      data: result,
    });
  } catch (error) {
    console.error('STK Push Error:', error.message);
    return jsonResponse(500, {
      success: false,
      error: error.message || 'Failed to initiate STK push',
    });
  }
}
