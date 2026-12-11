import dotenv from 'dotenv';
dotenv.config();

// In-memory store for tracking transactions between STK push and callback
const transactions = new Map();

// Cached OAuth token
let cachedToken = null;
let tokenExpiry = 0;

/**
 * Format phone number to Safaricom standard: 2547XXXXXXXX or 2541XXXXXXXX
 */
export function formatPhoneNumber(phone) {
  if (!phone) return '';
  let cleaned = String(phone).replace(/\D/g, ''); // strip non-digits

  if (cleaned.startsWith('0')) {
    cleaned = '254' + cleaned.substring(1);
  } else if (cleaned.startsWith('7') || cleaned.startsWith('1')) {
    cleaned = '254' + cleaned;
  } else if (cleaned.startsWith('254')) {
    // already starts with 254
  }
  return cleaned;
}

const SANDBOX_SHORTCODE = '174379';
const SANDBOX_PASSKEY = 'bfb279f9aa9bdbcf158e97dd71a467cd2e0c893059b10f78e6b72ada1ed2c919';

/**
 * Generate Safaricom Timestamp in East Africa Time (EAT, UTC+3): YYYYMMDDHHmmss
 */
export function getTimestamp() {
  const eatDate = new Date(Date.now() + 3 * 60 * 60 * 1000);
  const year = eatDate.getUTCFullYear();
  const month = String(eatDate.getUTCMonth() + 1).padStart(2, '0');
  const day = String(eatDate.getUTCDate()).padStart(2, '0');
  const hours = String(eatDate.getUTCHours()).padStart(2, '0');
  const minutes = String(eatDate.getUTCMinutes()).padStart(2, '0');
  const seconds = String(eatDate.getUTCSeconds()).padStart(2, '0');
  return `${year}${month}${day}${hours}${minutes}${seconds}`;
}

function validateDarajaConfig({ isSandbox, shortCode, passkey }) {
  if (isSandbox) return;
  if (!shortCode || shortCode === SANDBOX_SHORTCODE) {
    throw new Error(
      'DARAJA_BUSINESS_SHORTCODE must be set to your live Store Number / Paybill shortcode when DARAJA_ENVIRONMENT=production.'
    );
  }
  if (!passkey || passkey === SANDBOX_PASSKEY) {
    throw new Error(
      'DARAJA_PASSKEY must be set to your live Safaricom passkey when DARAJA_ENVIRONMENT=production.'
    );
  }
}

/**
 * Get Daraja API Base URL based on environment
 */
export function getBaseUrl() {
  const env = (process.env.DARAJA_ENVIRONMENT || 'sandbox').toLowerCase();
  return env === 'production'
    ? 'https://api.safaricom.co.ke'
    : 'https://sandbox.safaricom.co.ke';
}

/**
 * Generate OAuth access token from Safaricom
 */
export async function getOAuthToken() {
  const now = Date.now();
  if (cachedToken && tokenExpiry > now + 60000) {
    return cachedToken;
  }

  const consumerKey = process.env.DARAJA_CONSUMER_KEY;
  const consumerSecret = process.env.DARAJA_CONSUMER_SECRET;

  if (!consumerKey || !consumerSecret) {
    throw new Error('DARAJA_CONSUMER_KEY or DARAJA_CONSUMER_SECRET is not configured in .env');
  }

  const auth = Buffer.from(`${consumerKey}:${consumerSecret}`).toString('base64');
  const baseUrl = getBaseUrl();

  const response = await fetch(`${baseUrl}/oauth/v1/generate?grant_type=client_credentials`, {
    method: 'GET',
    headers: {
      Authorization: `Basic ${auth}`,
    },
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Failed to generate Safaricom access token: ${response.status} ${errorText}`);
  }

  const data = await response.json();
  cachedToken = data.access_token;
  tokenExpiry = now + (parseInt(data.expires_in, 10) || 3599) * 1000;
  return cachedToken;
}

/**
 * Initiate Lipa na M-Pesa Online (STK Push)
 */
export async function initiateSTKPush({
  phone,
  amount,
  accountReference = 'Tala Loans',
  transactionDesc = 'Loan Processing Fee',
}) {
  const formattedPhone = formatPhoneNumber(phone);
  if (!formattedPhone || formattedPhone.length !== 12) {
    throw new Error(`Invalid phone number: ${phone}. Must be a 10 or 12-digit Kenyan number.`);
  }

  const shortCode = process.env.DARAJA_BUSINESS_SHORTCODE || SANDBOX_SHORTCODE;
  const tillNumber = process.env.DARAJA_TILL_NUMBER || '1987690';
  const passkey = process.env.DARAJA_PASSKEY || SANDBOX_PASSKEY;
  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  const netlifyUrl = process.env.URL;
  const defaultCallbackUrl = vercelHost
    ? `https://${vercelHost}/api/mpesa/callback`
    : netlifyUrl
      ? `${netlifyUrl.replace(/\/$/, '')}/api/mpesa/callback`
      : 'https://mydomain.co.ke/api/mpesa/callback';
  const callbackUrl = process.env.DARAJA_CALLBACK_URL || defaultCallbackUrl;

  // In Sandbox with 174379, Safaricom requires 'CustomerPayBillOnline'. In Live Buy Goods, it uses 'CustomerBuyGoodsOnline'.
  const isSandbox = (process.env.DARAJA_ENVIRONMENT || 'sandbox').toLowerCase() === 'sandbox';
  validateDarajaConfig({ isSandbox, shortCode, passkey });

  const transactionType = (isSandbox && shortCode === SANDBOX_SHORTCODE)
    ? 'CustomerPayBillOnline'
    : (process.env.DARAJA_TRANSACTION_TYPE || 'CustomerBuyGoodsOnline');

  const consumerKey = process.env.DARAJA_CONSUMER_KEY;
  const consumerSecret = process.env.DARAJA_CONSUMER_SECRET;
  const simulate = process.env.DARAJA_SIMULATE_IF_NO_KEYS === 'true';

  const isBuyGoods = transactionType === 'CustomerBuyGoodsOnline';
  const partyB = isBuyGoods ? tillNumber : shortCode;

  // If live/sandbox keys are not supplied yet, provide graceful realistic simulation
  if ((!consumerKey || !consumerSecret) && simulate) {
    const createdAt = Date.now();
    const mockCheckoutId = 'ws_CO_SIM_' + createdAt + '_' + Math.floor(Math.random() * 100000);
    const mockRecord = {
      checkoutRequestId: mockCheckoutId,
      merchantRequestId: 'MOCK_MR_' + createdAt,
      phone: formattedPhone,
      amount: Math.round(Number(amount)),
      tillNumber,
      shortCode,
      partyB: tillNumber,
      transactionType,
      status: 'PENDING',
      createdAt,
      isSimulation: true,
    };
    transactions.set(mockCheckoutId, mockRecord);

    // Auto-complete simulation after 4 seconds to simulate user entering M-Pesa PIN
    setTimeout(() => {
      const tx = transactions.get(mockCheckoutId);
      if (tx && tx.status === 'PENDING') {
        tx.status = 'SUCCESS';
        tx.receiptNumber = 'QC' + Math.floor(10000000 + Math.random() * 90000000);
        tx.resultDesc = 'The service request is processed successfully.';
        tx.completedAt = Date.now();
      }
    }, 4000);

    return {
      success: true,
      simulated: true,
      message: 'STK push simulated. Waiting for M-Pesa PIN...',
      CheckoutRequestID: mockCheckoutId,
      MerchantRequestID: mockRecord.merchantRequestId,
      CustomerMessage: 'Success. Request accepted for processing',
      amount: mockRecord.amount,
      tillNumber,
      shortCode,
      partyB: tillNumber,
      transactionType,
    };
  }

  // Real Daraja STK Push call
  const token = await getOAuthToken();
  const timestamp = getTimestamp();
  const password = Buffer.from(`${shortCode}${passkey}${timestamp}`).toString('base64');
  const baseUrl = getBaseUrl();

  const payload = {
    BusinessShortCode: shortCode,
    Password: password,
    Timestamp: timestamp,
    TransactionType: transactionType,
    Amount: Math.round(Number(amount)),
    PartyA: formattedPhone,
    PartyB: partyB,
    PhoneNumber: formattedPhone,
    CallBackURL: callbackUrl,
    AccountReference: accountReference.substring(0, 12),
    TransactionDesc: transactionDesc.substring(0, 13),
  };

  console.log(
    `📤 Daraja STK Push [${isSandbox ? 'sandbox' : 'production'}]: Amount=Ksh ${payload.Amount}, Type=${payload.TransactionType}, BusinessShortCode=${payload.BusinessShortCode}, PartyB=${payload.PartyB}, Phone=${payload.PhoneNumber}`
  );

  const response = await fetch(`${baseUrl}/mpesa/stkpush/v1/processrequest`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json();

  if (data.ResponseCode === '0') {
    transactions.set(data.CheckoutRequestID, {
      checkoutRequestId: data.CheckoutRequestID,
      merchantRequestId: data.MerchantRequestID,
      phone: formattedPhone,
      amount: Math.round(Number(amount)),
      tillNumber,
      shortCode,
      partyB,
      transactionType,
      status: 'PENDING',
      createdAt: Date.now(),
      isSimulation: false,
    });

    return {
      success: true,
      CheckoutRequestID: data.CheckoutRequestID,
      MerchantRequestID: data.MerchantRequestID,
      CustomerMessage: data.CustomerMessage,
      ResponseDescription: data.ResponseDescription,
      amount: Math.round(Number(amount)),
      tillNumber,
      shortCode,
      partyB,
      transactionType,
    };
  } else {
    throw new Error(data.errorMessage || data.ResponseDescription || 'STK Push failed at Safaricom');
  }
}

/**
 * Handle Safaricom Webhook Callback
 */
export function handleDarajaCallback(callbackBody) {
  const stkCallback = callbackBody?.Body?.stkCallback;
  if (!stkCallback) return null;

  const checkoutRequestId = stkCallback.CheckoutRequestID;
  const merchantRequestId = stkCallback.MerchantRequestID;
  const resultCode = stkCallback.ResultCode;
  const resultDesc = stkCallback.ResultDesc;

  let metadata = {};
  if (stkCallback.CallbackMetadata?.Item) {
    stkCallback.CallbackMetadata.Item.forEach((item) => {
      metadata[item.Name] = item.Value;
    });
  }

  const existing = transactions.get(checkoutRequestId) || {
    checkoutRequestId,
    merchantRequestId,
    createdAt: Date.now(),
  };

  if (resultCode === 0) {
    existing.status = 'SUCCESS';
    existing.receiptNumber = metadata.MpesaReceiptNumber || 'QC' + Math.floor(10000000 + Math.random() * 90000000);
    existing.amount = metadata.Amount || existing.amount;
    existing.phone = metadata.PhoneNumber || existing.phone;
    existing.transactionDate = metadata.TransactionDate;
    existing.resultDesc = resultDesc;
    existing.completedAt = Date.now();
  } else {
    existing.status = 'FAILED';
    existing.resultCode = resultCode;
    existing.resultDesc = resultDesc;
    existing.completedAt = Date.now();
  }

  transactions.set(checkoutRequestId, existing);
  return existing;
}

/**
 * Return server health and non-secret Daraja configuration metadata
 */
export function getHealthInfo() {
  const hasConsumerKey = Boolean(process.env.DARAJA_CONSUMER_KEY);
  const environment = process.env.DARAJA_ENVIRONMENT || 'sandbox';
  const tillNumber = process.env.DARAJA_TILL_NUMBER || '1987690';
  const shortCode = process.env.DARAJA_BUSINESS_SHORTCODE || '174379';

  return {
    status: 'ok',
    message: 'Tala Loans Safaricom Daraja API Server is running',
    environment,
    shortCode,
    tillNumber,
    hasConfiguredKeys: hasConsumerKey,
    mode: hasConsumerKey ? 'LIVE/SANDBOX DARAJA API' : 'SIMULATION FALLBACK',
    timestamp: new Date().toISOString(),
  };
}

/**
 * Query Daraja STK Push Query API directly (stateless fallback for serverless environments)
 */
async function queryDarajaSTKStatus(checkoutRequestId) {
  const consumerKey = process.env.DARAJA_CONSUMER_KEY;
  const consumerSecret = process.env.DARAJA_CONSUMER_SECRET;
  if (!consumerKey || !consumerSecret) return null;

  const isSandbox = (process.env.DARAJA_ENVIRONMENT || 'sandbox').toLowerCase() === 'sandbox';
  const shortCode = process.env.DARAJA_BUSINESS_SHORTCODE || SANDBOX_SHORTCODE;
  const passkey = process.env.DARAJA_PASSKEY || SANDBOX_PASSKEY;
  validateDarajaConfig({ isSandbox, shortCode, passkey });
  const timestamp = getTimestamp();
  const password = Buffer.from(`${shortCode}${passkey}${timestamp}`).toString('base64');
  const baseUrl = getBaseUrl();

  const token = await getOAuthToken();
  const response = await fetch(`${baseUrl}/mpesa/stkpushquery/v1/query`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      BusinessShortCode: shortCode,
      Password: password,
      Timestamp: timestamp,
      CheckoutRequestID: checkoutRequestId,
    }),
  });

  const data = await response.json();

  // Transaction still active / subscriber locked while awaiting PIN entry
  if (data.errorCode === '500.001.1001') {
    return { checkoutRequestId, status: 'PENDING', isSimulation: false };
  }

  if (data.ResultCode === '0' || data.ResultCode === 0) {
    return {
      checkoutRequestId,
      status: 'SUCCESS',
      receiptNumber: data.MpesaReceiptNumber || 'QC' + timestamp.slice(-8),
      resultDesc: data.ResultDesc || 'The service request is processed successfully.',
      completedAt: Date.now(),
      isSimulation: false,
    };
  }

  if (data.ResultCode !== undefined && data.ResultCode !== null) {
    return {
      checkoutRequestId,
      status: 'FAILED',
      resultCode: data.ResultCode,
      resultDesc: data.ResultDesc || 'Transaction failed or cancelled',
      completedAt: Date.now(),
      isSimulation: false,
    };
  }

  return null;
}

/**
 * Query status of an ongoing transaction
 */
export async function getTransactionStatus(checkoutRequestId) {
  if (!checkoutRequestId) return null;

  const existing = transactions.get(checkoutRequestId);
  if (existing && (existing.status === 'SUCCESS' || existing.status === 'FAILED')) {
    return existing;
  }

  // Stateless simulation resolution across serverless instances
  if (checkoutRequestId.startsWith('ws_CO_SIM_')) {
    const parts = checkoutRequestId.split('_');
    const createdAt = Number(parts[3]);
    if (!Number.isNaN(createdAt)) {
      if (Date.now() - createdAt >= 4000) {
        const completed = {
          ...(existing || {}),
          checkoutRequestId,
          status: 'SUCCESS',
          receiptNumber: existing?.receiptNumber || 'QC' + String(createdAt).slice(-8),
          resultDesc: 'The service request is processed successfully.',
          completedAt: createdAt + 4000,
          isSimulation: true,
        };
        transactions.set(checkoutRequestId, completed);
        return completed;
      }
      return existing || { checkoutRequestId, status: 'PENDING', createdAt, isSimulation: true };
    }
  }

  // Real Daraja fallback across serverless instances where callback may hit another container
  try {
    const queried = await queryDarajaSTKStatus(checkoutRequestId);
    if (queried) {
      const merged = { ...(existing || {}), ...queried };
      transactions.set(checkoutRequestId, merged);
      return merged;
    }
  } catch (err) {
    console.warn('Daraja STK query fallback warning:', err.message);
  }

  return existing || null;
}
