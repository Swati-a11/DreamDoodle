import express from 'express';
import userAuth from '../middlewares/auth.js';
import { createOrder, verifyPayment } from '../controller/paymentController.js';

const paymentRouter = express.Router();

paymentRouter.post('/create-order', userAuth, createOrder);
paymentRouter.post('/verify', userAuth, verifyPayment);

export default paymentRouter;
