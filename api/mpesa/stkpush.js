import { initiateSTKPush } from '../../server/daraja.js';
import { handleRequestGuard } from '../_utils.js';

export default async function handler(req, res) {
  if (handleRequestGuard(req, res, 'POST')) return;

  try {
    const { phone, amount, accountReference, transactionDesc } = req.body || {};

    if (!phone) {
      return res.status(400).json({ success: false, error: 'Phone number is required.' });
    }

    if (!amount || Number(amount) <= 0) {
      return res.status(400).json({ success: false, error: 'Valid payment amount is required.' });
    }

    const result = await initiateSTKPush({
      phone,
      amount,
      accountReference: accountReference || 'Tala Loan',
      transactionDesc: transactionDesc || 'Processing Fee',
    });

    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error('STK Push Error:', error.message);
    return res.status(500).json({
      success: false,
      error: error.message || 'Failed to initiate STK push',
    });
  }
}
