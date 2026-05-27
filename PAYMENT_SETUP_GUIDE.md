# Complete Razorpay Payment Integration Setup Guide

## Table of Contents
1. [Environment Setup](#environment-setup)
2. [Backend Installation](#backend-installation)
3. [Frontend Configuration](#frontend-configuration)
4. [Database Models](#database-models)
5. [Testing the Integration](#testing-the-integration)
6. [Production Deployment](#production-deployment)

---

## Environment Setup

### Step 1: Get Razorpay API Keys

1. Go to https://dashboard.razorpay.com
2. Sign up or log in
3. Navigate to Settings → API Keys
4. Copy both keys:
   - **Key ID** (starts with `rzp_test_` or `rzp_live_`)
   - **Key Secret** (keep this secret!)

### Step 2: Create `.env` in server folder

Create `server/.env`:

```env
# MongoDB
MONGODB_URI=mongodb://localhost:27017/dreamdoodle
# Or for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dreamdoodle

# JWT
JWT_SECRET=your_super_secret_jwt_key_change_this

# ClipDrop API (for image generation)
CLIPDROP_API=your_clipdrop_api_key

# Razorpay (TEST mode)
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxxxxxxx
RAZORPAY_KEY_SECRET=xxxxxxxxxxxxxxxxxxxx

# Server
PORT=4000
NODE_ENV=development
```

### Step 3: Create `.env.local` in client folder

Create `client/.env.local`:

```env
VITE_BACKEND_URL=http://localhost:4000
VITE_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxxxxxxx
```

---

## Backend Installation

### Step 1: Install Dependencies

```bash
cd server
npm install razorpay
```

Your `package.json` should already have:
```json
{
  "dependencies": {
    "express": "^4.x",
    "cors": "^2.x",
    "dotenv": "^16.x",
    "mongoose": "^7.x",
    "bcryptjs": "^2.x",
    "jsonwebtoken": "^9.x",
    "axios": "^1.x",
    "form-data": "^4.x",
    "razorpay": "^2.x"
  }
}
```

### Step 2: Verify File Structure

```
server/
├── models/
│   ├── userModel.js         ✅
│   └── transactionModel.js  ✅ (created)
├── controller/
│   ├── userController.js    ✅
│   ├── imageController.js   ✅
│   └── paymentController.js ✅ (created)
├── routes/
│   ├── userRotes.js         ✅
│   ├── imageRoutes.js       ✅
│   └── paymentRoutes.js     ✅ (created)
├── middlewares/
│   └── auth.js              ✅
├── server.js                ✅
└── .env                     ✅ (create this)
```

### Step 3: Verify server.js includes all routes

Your `server/server.js` should have:

```javascript
import paymentRouter from './routes/paymentRoutes.js';
// ...
app.use('/api/payment', paymentRouter);
```

✅ Already done.

### Step 4: Start Backend Server

```bash
npm run dev
# or
node server.js
```

**Expected Output:**
```
[API] Server running on port 4000
MongoDB connected
```

---

## Frontend Configuration

### Step 1: Verify Dependencies

`client/package.json` should include:
```json
{
  "dependencies": {
    "react": "^18.x",
    "react-router-dom": "^6.x",
    "axios": "^1.x",
    "react-toastify": "^10.x"
  },
  "devDependencies": {
    "vite": "^5.x"
  }
}
```

### Step 2: Verify Component Files

```
client/src/
├── context/
│   └── AppContext.jsx         ✅ (updated)
├── components/
│   ├── Login.jsx              ✅ (updated)
│   ├── Navbar.jsx             ✅ (updated)
│   └── GenerateBtn.jsx        ✅ (updated)
├── pages/
│   ├── BuyCredit.jsx          ✅ (updated)
│   ├── Result.jsx             ✅ (updated)
│   └── Home.jsx               ✅
├── assets/
│   └── assets.js              ✅ (updated with correct plans)
└── .env.local                 ✅ (create this)
```

### Step 3: Verify BuyCredit.jsx has all functions

Key functions should be present:
- ✅ `loadRazorpayScript()` - Loads SDK from CDN
- ✅ `purchasePlan(plan)` - Handles purchase flow
- ✅ Console logging at each step

### Step 4: Start Frontend Server

```bash
npm run dev
```

**Expected Output:**
```
VITE v5.x.x  ready in 245 ms

➜  Local:   http://localhost:5173/
```

---

## Database Models

### 1. User Model (`server/models/userModel.js`)

```javascript
creditBalance: { type: Number, default: 5 }
```

✅ Already has this.

### 2. Transaction Model (`server/models/transactionModel.js`)

```javascript
{
  userId: ObjectId,          // Reference to User
  orderId: String,           // Razorpay order ID
  paymentId: String,         // Razorpay payment ID (set after payment)
  signature: String,         // Payment signature (for verification)
  amount: Number,            // Amount in INR
  credits: Number,           // Number of credits purchased
  status: String,            // 'created' → 'paid'
  receipt: String,           // Receipt number
  createdAt: Date,           // Auto
  updatedAt: Date            // Auto
}
```

✅ Already created.

---

## Testing the Integration

### Quick Test Checklist

**Before Testing:**
- [ ] Backend running on port 4000
- [ ] Frontend running on port 5173
- [ ] MongoDB connected
- [ ] Razorpay keys in .env
- [ ] Razorpay test credentials (not production)

### Test 1: User Login

1. Go to http://localhost:5173
2. Click "Login"
3. Sign up or login
4. Expected: Navbar shows user name and "Credit left: 5"

### Test 2: Generate Image

1. Click "Generate Images" button
2. Go to Result page
3. Enter a prompt
4. Click "Generate"
5. Expected: Image is generated and "Credit left: 4"

### Test 3: Razorpay Order Creation

1. Click "Pricing" → Select a plan
2. Click "Purchase"
3. Expected: Popup opens after 2-3 seconds

**If popup doesn't open:**
1. Open DevTools (F12)
2. Go to Console tab
3. Look for `[PAYMENT]` logs
4. Find the error message

### Test 4: Complete Payment

1. Razorpay popup opens
2. Fill dummy test details:
   - Email: any@test.com
   - Phone: 9999999999
   - Click "Pay"
3. On next screen:
   - Card: `4111 1111 1111 1111`
   - Expiry: any future date
   - CVV: 123
4. Click "Pay"
5. Expected: Payment success message

### Test 5: Verify Credits Updated

1. Payment popup closes
2. Toast shows "Payment successful. Credits updated."
3. Redirect to home page
4. Navbar shows updated credit balance

---

## Razorpay Test Credentials

Use these to test without real charges:

### Test Cards:

| Type | Card | Expiry | CVV | Result |
|------|------|--------|-----|--------|
| Visa | 4111 1111 1111 1111 | Any future date | Any 3 digits | Success |
| Visa | 5555 5555 5555 4444 | Any future date | Any 3 digits | Success |
| International | 3566 0020 2920 0008 | Any future date | Any 3 digits | Success |

### Test UPI:

- `success@razorpay` → Successful payment
- `failure@razorpay` → Payment declined
- `otp@razorpay` → OTP required

---

## Troubleshooting

### Issue: "Razorpay is not defined"

**Cause:** SDK not loaded

**Solution:**
1. Check DevTools → Network tab
2. Search for "checkout.razorpay.com"
3. If not there, check browser console for network errors
4. Disable ad blocker
5. Try incognito mode

### Issue: "Invalid plan selected"

**Cause:** Plan ID mismatch

**Solution:**
1. Check if plan ID in `assets.js` matches backend
2. Backend now accepts: "Basic", "Pro", "Premium" (and uppercase versions)
3. Check console logs for actual plan ID sent

### Issue: Popup opens but says "Invalid order_id"

**Cause:** Order not created properly

**Solution:**
1. Check backend logs for order creation error
2. Verify Razorpay credentials in .env
3. Check MongoDB connection
4. Try creating order manually via console

### Issue: Payment completed but credits not updated

**Cause:** Verification failed

**Solution:**
1. Check backend logs for signature mismatch
2. Verify RAZORPAY_KEY_SECRET is correct
3. Check if transaction was saved to MongoDB

---

## Production Deployment

### Step 1: Get Production Keys

1. Go to Razorpay Dashboard
2. Verify Business details
3. Switch to Live mode (toggle)
4. Get Live keys (starts with `rzp_live_`)

⚠️ **WARNING:** Don't share production keys!

### Step 2: Update Environment Variables

**Backend (.env):**
```env
RAZORPAY_KEY_ID=rzp_live_xxxxxxxxxxxxxxxxxx
RAZORPAY_KEY_SECRET=xxxxxxxxxxxxxxxx
NODE_ENV=production
```

**Frontend (.env):**
```env
VITE_RAZORPAY_KEY_ID=rzp_live_xxxxxxxxxxxxxxxxxx
VITE_BACKEND_URL=https://your-domain.com/api
```

### Step 3: Use HTTPS Only

Razorpay requires HTTPS in production. Deploy to:
- Heroku
- Vercel
- AWS
- DigitalOcean
- etc.

### Step 4: Test Payment Gateway

1. Process a small payment (₹1)
2. Verify balance updated in MongoDB
3. Check Razorpay Dashboard for transaction

---

## API Endpoints Reference

### Create Order

**URL:** `POST /api/payment/create-order`

**Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

**Body:**
```json
{
  "planId": "Basic"
}
```

**Response (Success):**
```json
{
  "success": true,
  "order": {
    "id": "order_1234567890",
    "amount": 9900,
    "currency": "INR"
  },
  "keyId": "rzp_test_xxxxx",
  "credits": 10,
  "amount": 99
}
```

### Verify Payment

**URL:** `POST /api/payment/verify`

**Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

**Body:**
```json
{
  "razorpay_order_id": "order_1234567890",
  "razorpay_payment_id": "pay_1234567890",
  "razorpay_signature": "xxxxxxxxxxxxxxxxxxxxx"
}
```

**Response (Success):**
```json
{
  "success": true,
  "creditBalance": 15,
  "message": "Payment verified and credits added"
}
```

---

## Code Files Summary

### Created/Updated Files:

1. **`server/models/transactionModel.js`** - Transaction tracking
2. **`server/controller/paymentController.js`** - Payment logic
3. **`server/routes/paymentRoutes.js`** - Payment endpoints
4. **`client/src/pages/BuyCredit.jsx`** - Purchase UI
5. **`client/src/pages/Result.jsx`** - Image generation
6. **`client/src/components/GenerateBtn.jsx`** - Home CTA button
7. **`client/src/context/AppContext.jsx`** - Auth & credit management
8. **`server/server.js`** - Route registration
9. **`client/src/assets/assets.js`** - Plan definitions

### No Changes Needed:

- `server/models/userModel.js` - Already has creditBalance
- `server/middlewares/auth.js` - Already validates JWT
- `server/routes/userRotes.js` - Already handles login/register
- `server/routes/imageRoutes.js` - Already handles generation

---

## Next Steps

1. ✅ Set up environment variables
2. ✅ Install dependencies
3. ✅ Start backend & frontend
4. ✅ Login with a test account
5. ✅ Test purchase flow
6. ✅ Verify credits updated
7. ✅ Test image generation
8. ✅ Deploy to production when ready

---

## Need Help?

Check `RAZORPAY_DEBUG_GUIDE.md` for detailed debugging steps and common issues.
