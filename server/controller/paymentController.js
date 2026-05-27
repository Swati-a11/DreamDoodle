import Razorpay from 'razorpay';
import crypto from 'crypto';
import Transaction from '../models/transactionModel.js';
import userModel from '../models/userModel.js';

let razorpay = null;

if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
  console.error('[RAZORPAY] ❌ Missing RAZORPAY_KEY_ID or RAZORPAY_KEY_SECRET in .env');
} else {
  try {
    razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });
    console.log('[RAZORPAY] ✅ Razorpay initialized successfully');
  } catch (error) {
    console.error('[RAZORPAY] ❌ Failed to initialize Razorpay:', error.message);
  }
}

const plans = {
  BASIC: { amount: 99, credits: 10 },
  PRO: { amount: 199, credits: 25 },
  PREMIUM: { amount: 499, credits: 80 },
  Basic: { amount: 99, credits: 10 },
  Pro: { amount: 199, credits: 25 },
  Premium: { amount: 499, credits: 80 },
};

export const createOrder = async (req, res) => {
  try {
    if (!razorpay) {
      console.error('[API] ❌ Razorpay not initialized. Check RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in .env');
      return res.status(500).json({
        success: false,
        message: 'Payment service not configured. Please contact support.',
      });
    }

    const { planId } = req.body;
    console.log('[API] createOrder called with planId:', planId);
    console.log('[API] userId:', req.userId);
    
    const plan = plans[planId];
    console.log('[API] Matched plan:', plan);

    if (!plan) {
      console.error('[API] ❌ Invalid plan:', planId, 'Available plans:', Object.keys(plans));
      return res.status(400).json({
        success: false,
        message: `Invalid credit plan selected. Available: ${Object.keys(plans).join(', ')}`,
      });
    }

    const orderOptions = {
      amount: plan.amount * 100,
      currency: 'INR',
      notes: {
        userId: req.userId.toString(),
        credits: plan.credits.toString(),
        planId,
      },
    };

    console.log('[API] Creating Razorpay order with options:', orderOptions);
    const order = await razorpay.orders.create(orderOptions);
    console.log('[API] ✅ Order created:', order.id);

    console.log('[API] Creating transaction...');
    const transaction = await Transaction.create({
      userId: req.userId,
      orderId: order.id,
      amount: plan.amount,
      credits: plan.credits,
      receipt: order.receipt,
      status: 'created',
    });
    console.log('[API] ✅ Transaction saved:', transaction._id);

    const responseData = {
      success: true,
      order: {
        id: order.id,
        amount: order.amount,
        currency: order.currency,
      },
      keyId: process.env.RAZORPAY_KEY_ID,
      credits: plan.credits,
      amount: plan.amount,
    };
    
    console.log('[API] Sending response:', responseData);
    return res.status(200).json(responseData);
  } catch (error) {
    console.error('[API] ❌ Create Order Error:', error.message);
    console.error('[API] Error details:', error);
    if (error.response) {
      console.error('[API] Razorpay API response:', error.response.data);
    }
    return res.status(500).json({
      success: false,
      message: error.message || 'Unable to create Razorpay order',
    });
  }
};

export const verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body;

    console.log('[API] verifyPayment called');
    console.log('[API] Order ID:', razorpay_order_id);
    console.log('[API] Payment ID:', razorpay_payment_id);

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      console.error('[API] ❌ Missing verification data');
      return res.status(400).json({
        success: false,
        message: 'Missing payment verification data',
      });
    }

    const generatedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    console.log('[API] Generated signature:', generatedSignature);
    console.log('[API] Received signature:', razorpay_signature);
    console.log('[API] Signatures match:', generatedSignature === razorpay_signature);

    if (generatedSignature !== razorpay_signature) {
      console.error('[API] ❌ Signature mismatch');
      return res.status(400).json({
        success: false,
        message: 'Invalid Razorpay signature',
      });
    }
    
    console.log('[API] ✅ Signature verified');

    const transaction = await Transaction.findOne({ orderId: razorpay_order_id });
    if (!transaction) {
      console.error('[API] ❌ Transaction not found for order:', razorpay_order_id);
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      });
    }

    if (transaction.status === 'paid') {
      console.log('[API] Transaction already paid, returning existing balance');
      const user = await userModel.findById(req.userId);
      return res.status(200).json({
        success: true,
        creditBalance: user?.creditBalance || 0,
      });
    }

    const user = await userModel.findById(req.userId);
    if (!user) {
      console.error('[API] ❌ User not found:', req.userId);
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    user.creditBalance = Number(user.creditBalance || 0) + Number(transaction.credits);
    await user.save();
    console.log('[API] ✅ User credits updated:', user.creditBalance);

    transaction.paymentId = razorpay_payment_id;
    transaction.signature = razorpay_signature;
    transaction.status = 'paid';
    await transaction.save();
    console.log('[API] ✅ Transaction marked as paid');

    return res.status(200).json({
      success: true,
      creditBalance: user.creditBalance,
      message: 'Payment verified and credits added',
    });
  } catch (error) {
    console.error('[API] ❌ Verify Payment Error:', error.message);
    console.error('[API] Error details:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Payment verification failed',
    });
  }
};
