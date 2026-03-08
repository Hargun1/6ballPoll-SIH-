import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import Razorpay from 'razorpay';
import crypto from 'crypto';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5055;

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

// Public key for frontend
app.get('/api/public-key', (req, res) => {
  res.json({ key: process.env.RAZORPAY_KEY_ID || '' });
});

// Merchant info endpoint
app.get('/api/merchant', (req, res) => {
  res.json({
    upi: process.env.MERCHANT_UPI || '',
    name: process.env.MERCHANT_NAME || 'Jharkhand Marketplace Seller',
    bank: {
      accountName: process.env.MERCHANT_BANK_NAME || '',
      accountNumber: process.env.MERCHANT_BANK_ACCOUNT || '',
      ifsc: process.env.MERCHANT_BANK_IFSC || ''
    }
  });
});

// Create Razorpay order
app.post('/api/create-order', async (req, res) => {
  try {
    const { amount, currency = 'INR', receipt, notes } = req.body;
    if (!amount) return res.status(400).json({ error: 'Amount required' });

    const order = await razorpay.orders.create({
      amount: Math.round(Number(amount) * 100),
      currency,
      receipt: receipt || `rcpt_${Date.now()}`,
      notes: notes || {}
    });
    res.json({ order });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Verify payment signature
app.post('/api/verify', (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret) return res.status(500).json({ error: 'Server misconfigured' });

  const body = `${razorpay_order_id}|${razorpay_payment_id}`;
  const expected = crypto.createHmac('sha256', secret).update(body).digest('hex');
  const valid = expected === razorpay_signature;
  res.json({ valid });
});

app.listen(PORT, () => console.log(`Payments server running on port ${PORT}`));


