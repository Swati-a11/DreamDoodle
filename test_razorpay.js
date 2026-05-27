import Razorpay from 'razorpay';

const razorpay = new Razorpay({
  key_id: 'rzp_test_SpFs6BEqxMOByB',
  key_secret: 'mQ4NQ0OfaBaelzvNjI0sNQAm',
});

const orderOptions = {
  amount: 9900,
  currency: 'INR',
  receipt: 'test_receipt',
  payment_capture: 1,
  notes: {
    userId: 'test',
    credits: '10',
    planId: 'Basic',
  },
};

try {
  const order = await razorpay.orders.create(orderOptions);
  console.log('Order created:', order);
} catch (error) {
  console.error('Error:', error.message);
  if (error.response) {
    console.error('Response:', error.response.data);
  }
}