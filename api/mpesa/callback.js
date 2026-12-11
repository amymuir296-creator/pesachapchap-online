import { handleDarajaCallback } from '../../server/daraja.js';
import { handleRequestGuard } from '../_utils.js';

export default function handler(req, res) {
  if (handleRequestGuard(req, res, 'POST')) return;

  try {
    handleDarajaCallback(req.body);
    return res.status(200).json({
      ResultCode: 0,
      ResultDesc: 'Callback received and processed successfully',
    });
  } catch (error) {
    console.error('Error handling Safaricom callback:', error.message);
    return res.status(500).json({
      ResultCode: 1,
      ResultDesc: 'Callback processing error',
    });
  }
}
