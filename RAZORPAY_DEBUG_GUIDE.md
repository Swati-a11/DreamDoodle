# Razorpay Payment Integration - Complete Debugging Guide

## ✅ What Was Fixed

Your Razorpay checkout wasn't opening due to these issues:

1. **Plan ID Mismatch**: Frontend sent "Basic" but backend only recognized "BASIC"
   - ✅ Fixed: Backend now accepts both formats

2. **SDK Loading Race Condition**: Script wasn't fully ready before using `window.Razorpay`
   - ✅ Fixed: Added `async` and better timing checks

3. **Missing Console Logs**: No way to diagnose failures
   - ✅ Fixed: Added comprehensive logging at every step

4. **Missing Error Details**: Errors weren't descriptive
   - ✅ Fixed: Added detailed error messages and validation

---

## 🔍 Step-by-Step Payment Flow

### Frontend Flow:
```
1. User clicks "Purchase" button
   ↓
2. Check if user is logged in
   ↓
3. Load Razorpay SDK from CDN
   ↓
4. POST /api/payment/create-order
   ↓
5. Receive order object with order.id
   ↓
6. Validate order.id exists
   ↓
7. Check window.Razorpay is a function
   ↓
8. Create Razorpay checkout instance
   ↓
9. Open checkout popup
   ↓
10. User enters payment details
   ↓
11. Payment handler triggered on success
   ↓
12. POST /api/payment/verify
   ↓
13. Backend verifies signature
   ↓
14. Update user creditBalance
   ↓
15. Close popup and redirect
```

### Backend Flow:
```
1. Receive createOrder request
   ↓
2. Validate planId exists
   ↓
3. Create Razorpay order via API
   ↓
4. Save transaction to MongoDB
   ↓
5. Return order object + Razorpay key
   ↓
... (user completes payment) ...
   ↓
6. Receive verifyPayment request
   ↓
7. Verify signature with HMAC-SHA256
   ↓
8. Find transaction by order ID
   ↓
9. Fetch user from MongoDB
   ↓
10. Add credits to user
   ↓
11. Mark transaction as paid
   ↓
12. Return updated creditBalance
```

---

## 🛠️ Console Debugging Steps

### Step 1: Check if Razorpay SDK loaded
Open browser DevTools → Console tab
```
window.Razorpay
```
**Expected Output:**
```
ƒ (options) { ... }  (a function)
```

**If you get `undefined`:**
- Razorpay script failed to load from CDN
- Check network in DevTools → Network tab
- Search for "checkout.razorpay.com"
- If it shows 404 or red, CDN is down or blocked

---

### Step 2: Click Purchase and check console logs
Look for logs starting with `[PAYMENT]`:

```
[PAYMENT] Purchase initiated for plan: {id: "Basic", price: 99, credits: 10, desc: "..."}
[RAZORPAY] Checking if script already loaded...
[RAZORPAY] Creating and appending script tag...
[RAZORPAY] Script appended to document.body
[RAZORPAY] ✅ Script loaded successfully
[RAZORPAY] window.Razorpay exists: function
[PAYMENT] Creating order with planId: Basic
[PAYMENT] Order response: {success: true, order: {id: "order_xxx", amount: 9900, currency: "INR"}, keyId: "rzp_test_xxx", ...}
[PAYMENT] Razorpay Key ID: ✅ Present
[PAYMENT] window.Razorpay type: function
[PAYMENT] Razorpay options: {key: "rzp_test_xxx", amount: 9900, ...}
[PAYMENT] Opening Razorpay checkout...
[PAYMENT] ✅ Checkout opened successfully
```

---

### Step 3: Check Network tab
1. Open DevTools → Network tab
2. Filter by XHR/Fetch
3. Click Purchase
4. Look for these requests:

**Request 1: POST /api/payment/create-order**
```
Status: 200
Response:
{
  "success": true,
  "order": {
    "id": "order_1234567890",
    "amount": 9900,
    "currency": "INR"
  },
  "keyId": "rzp_test_xxxxx",
  "credits": 10
}
```

**Request 2: https://checkout.razorpay.com/v1/checkout.js**
```
Status: 200
Size: ~150KB
Type: script
```

---

### Step 4: Check backend server logs
When you click Purchase, you should see:

```
[API] createOrder called with planId: Basic
[API] userId: [user_mongodb_id]
[API] Matched plan: { amount: 99, credits: 10 }
[API] Creating Razorpay order with options: {...}
[API] ✅ Order created: order_1234567890
[API] ✅ Transaction saved: [transaction_mongodb_id]
[API] Sending response: {success: true, order: {...}, keyId: "...", ...}
```

---

## ❌ Common Issues & Solutions

### Issue 1: "Razorpay is not defined"
**Cause:** `window.Razorpay` is undefined
**Solution:**
- Check Network tab → Is checkout.js loading? (200 status?)
- Is it blocked by ad blocker or CORS?
- Try disabling extensions
- Check if CDN is accessible: https://checkout.razorpay.com/v1/checkout.js

### Issue 2: "Cannot read property 'Razorpay' of undefined"
**Cause:** `window` object doesn't have Razorpay
**Solution:**
- Same as Issue 1
- Make sure script loaded before trying to use it
- Check that `script.async = true` is set

### Issue 3: Popup opens but says "Invalid order_id"
**Cause:**
- `order.id` not returned from backend
- Razorpay key mismatch
- Order not created properly
**Solution:**
1. Check backend logs for order creation
2. Verify RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in .env
3. Check browser console for order response

### Issue 4: "Invalid plan selected"
**Cause:** Plan ID doesn't match backend
**Solution:**
- Frontend sends plan.id = "Basic"
- Backend was looking for "BASIC"
- ✅ Now fixed - backend accepts both

### Issue 5: Payment completed but credits not updated
**Cause:** Signature verification failed
**Solution:**
1. Check backend logs for signature mismatch
2. Verify RAZORPAY_KEY_SECRET is correct
3. Ensure it matches the key used in frontend

### Issue 6: Order created but Razorpay won't open
**Cause:**
- `new window.Razorpay()` constructor called before SDK loaded
- Missing `order_id` in options
**Solution:**
- Check console logs for timing
- Verify `order.id` exists in options
- Check if `window.Razorpay` is a function before creating

---

## ✅ Verification Checklist

Before testing payment, verify:

### Backend (.env file):
```
□ RAZORPAY_KEY_ID=rzp_test_xxxxxx  (starts with rzp_test_)
□ RAZORPAY_KEY_SECRET=your_secret  (from Razorpay dashboard)
□ MONGODB_URI=your_connection      (MongoDB working)
□ JWT_SECRET=your_secret           (JWT working)
```

### Frontend (.env.local or .env):
```
□ VITE_RAZORPAY_KEY_ID=rzp_test_xxxxxx  (same as backend)
□ VITE_BACKEND_URL=http://localhost:4000
```

### Server Status:
```
□ npm run dev (backend running)
□ npm run dev (frontend running)
□ MongoDB connected
□ No errors in backend terminal
```

### Browser:
```
□ Logged in as a user
□ Have positive credit balance (initially 5)
□ No ad blocker blocking checkout.razorpay.com
□ DevTools console open for logging
□ Not in private/incognito mode (sometimes causes issues)
```

---

## 🧪 Test the Full Payment Flow

### 1. Test Order Creation Only
```javascript
// Open browser console and paste:
fetch('http://localhost:4000/api/payment/create-order', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer ' + localStorage.getItem('token')
  },
  body: JSON.stringify({ planId: 'Basic' })
})
.then(r => r.json())
.then(d => console.log(d))
```

**Expected:**
```json
{
  "success": true,
  "order": {
    "id": "order_xxx",
    "amount": 9900,
    "currency": "INR"
  },
  "keyId": "rzp_test_xxx"
}
```

### 2. Test SDK Loading
```javascript
// Check if SDK loaded
console.log('Razorpay type:', typeof window.Razorpay);
// Expected: function
```

### 3. Manually Trigger Checkout (Advanced)
```javascript
const options = {
  key: localStorage.getItem('razorpay_key'),  // Get from order response
  amount: 9900,
  currency: 'INR',
  name: 'DreamDoodle',
  description: 'Buy 10 credits',
  order_id: 'order_xxxxx',  // From order response
  handler: function(response) {
    console.log('Payment successful:', response);
  }
};

const rzp = new window.Razorpay(options);
rzp.open();
```

---

## 📝 Console Output Reference

### ✅ Success Scenario:
```
[PAYMENT] Purchase initiated for plan: {id: "Basic", price: 99, credits: 10, ...}
[PAYMENT] Loading Razorpay SDK...
[RAZORPAY] Checking if script already loaded...
[RAZORPAY] Creating and appending script tag...
[RAZORPAY] Script appended to document.body
[RAZORPAY] ✅ Script loaded successfully
[RAZORPAY] window.Razorpay exists: function
[PAYMENT] Creating order with planId: Basic
[PAYMENT] Order response: {success: true, order: {...}, keyId: "..."}
[PAYMENT] Razorpay Key ID: ✅ Present
[PAYMENT] window.Razorpay type: function
[PAYMENT] Razorpay options: {...}
[PAYMENT] Opening Razorpay checkout...
[PAYMENT] ✅ Checkout opened successfully
```

### ❌ Failure Scenarios:

**Failure 1: SDK won't load**
```
[RAZORPAY] ❌ Failed to load script from CDN
```
→ Check internet, CDN blocking, CORS

**Failure 2: Order creation failed**
```
[PAYMENT] ❌ Order creation error: [error details]
[PAYMENT] Error response: {success: false, message: "Invalid plan selected"}
```
→ Check plan ID, backend logs

**Failure 3: Invalid order.id**
```
[PAYMENT] ❌ Order response missing order.id
```
→ Backend not returning order properly

**Failure 4: Razorpay not a function**
```
[PAYMENT] ❌ window.Razorpay is not a constructor: undefined
```
→ SDK not loaded, check CDN request

---

## 🔐 Security Best Practices

1. **Never log sensitive data** (keys, signatures in production)
2. **Always verify signature** on backend
3. **Use environment variables** for keys
4. **HTTPS only** in production (Razorpay requires it)
5. **Validate plan ID** on backend before charging
6. **Check user creditBalance** before accepting payment

---

## 📞 Getting Help

If you're stuck:

1. Open **DevTools Console** and look for `[PAYMENT]` logs
2. Check **Network tab** for failed requests
3. Check **Backend logs** for error messages
4. Verify all **environment variables** are set
5. Try **refreshing the page** and trying again
6. Check **Razorpay Dashboard** if order was created
7. Test with **Razorpay test credentials** (not production)

---

## 📚 Files Changed

- `client/src/pages/BuyCredit.jsx` - Added logging and better error handling
- `server/controller/paymentController.js` - Added logging and plan ID flexibility
- `server/routes/paymentRoutes.js` - No changes needed
- `server/server.js` - Already registered payment routes

All changes are backwards compatible and add debugging without changing the API.
