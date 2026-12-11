import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import {
  initiateSTKPush,
  handleDarajaCallback,
  getTransactionStatus,
  getHealthInfo,
} from './daraja.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request Logger
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`);
  next();
});

// Health Check Endpoint
app.get('/api/health', (req, res) => {
  res.json(getHealthInfo());
});

/**
 * Trigger Lipa na M-Pesa Online (STK Push)
 * Body: { phone: '0712345678', amount: 350, accountReference: 'Tala Loan' }
 */
app.post('/api/mpesa/stkpush', async (req, res) => {
  try {
    const { phone, amount, accountReference, transactionDesc } = req.body;

    if (!phone) {
      return res.status(400).json({ success: false, error: 'Phone number is required.' });
    }

    if (!amount || Number(amount) <= 0) {
      return res.status(400).json({ success: false, error: 'Valid payment amount is required.' });
    }

    console.log(`🚀 Initiating STK Push for ${phone} - Ksh ${amount}`);

    const result = await initiateSTKPush({
      phone,
      amount,
      accountReference: accountReference || 'Tala Loan',
      transactionDesc: transactionDesc || 'Processing Fee',
    });

    res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error('❌ STK Push Error:', error.message);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to initiate STK push',
    });
  }
});

/**
 * Safaricom Webhook Callback Endpoint
 * Safaricom posts transaction results here asynchronously
 */
app.post('/api/mpesa/callback', (req, res) => {
  try {
    console.log('📥 Received Safaricom Daraja Webhook Callback:');
    console.log(JSON.stringify(req.body, null, 2));

    const updatedTransaction = handleDarajaCallback(req.body);

    // Safaricom expects a standard JSON acknowledgment
    res.json({
      ResultCode: 0,
      ResultDesc: 'Callback received and processed successfully',
    });
  } catch (error) {
    console.error('❌ Error handling Safaricom callback:', error.message);
    res.status(500).json({
      ResultCode: 1,
      ResultDesc: 'Callback processing error',
    });
  }
});

/**
 * Query Transaction Status Endpoint
 * Polled by the frontend to verify when customer enters M-Pesa PIN
 */
app.get('/api/mpesa/query/:checkoutRequestId', async (req, res) => {
  const { checkoutRequestId } = req.params;
  const transaction = await getTransactionStatus(checkoutRequestId);

  if (!transaction) {
    return res.status(404).json({
      success: false,
      status: 'NOT_FOUND',
      message: 'No transaction found for this CheckoutRequestID',
    });
  }

  res.json({
    success: true,
    data: transaction,
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`🚀 Tala Loans Daraja Backend running on http://localhost:${PORT}`);
  console.log(`   - Environment: ${process.env.DARAJA_ENVIRONMENT || 'sandbox'}`);
  console.log(`   - Till Number: ${process.env.DARAJA_TILL_NUMBER || '1987690'}`);
  console.log(`   - Shortcode:   ${process.env.DARAJA_BUSINESS_SHORTCODE || '174379'}`);
  console.log(`=======================================================`);
});
