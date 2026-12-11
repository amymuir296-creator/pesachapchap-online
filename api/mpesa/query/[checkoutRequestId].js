import { getTransactionStatus } from '../../../server/daraja.js';
import { handleRequestGuard } from '../../_utils.js';

export default async function handler(req, res) {
  if (handleRequestGuard(req, res, 'GET')) return;

  const { checkoutRequestId } = req.query || {};
  const transaction = await getTransactionStatus(checkoutRequestId);

  if (!transaction) {
    return res.status(404).json({
      success: false,
      status: 'NOT_FOUND',
      message: 'No transaction found for this CheckoutRequestID',
    });
  }

  return res.status(200).json({
    success: true,
    data: transaction,
  });
}
