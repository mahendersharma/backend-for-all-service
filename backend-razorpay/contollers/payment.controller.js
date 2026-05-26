import Razorpay from 'razorpay';
import dotenv from 'dotenv';
dotenv.config();
import PaymentModel from '../models/payment.model.js';
import Product from '../models/profuct.model.js'; // Notice the 'f' in profuct

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// Added 'export' keyword directly here
export async function createOrder(req, res) {
  try {
    const product = await Product.findOne();
    
    if (!product) {
      return res.status(404).json({ error: 'No product found' });
    }

    const options = {
      amount: product.price.amount * 100, // NOTE: Razorpay expects amounts in paise (e.g., ₹1.00 = 100)
      currency: 'INR',
    };

    const order = await razorpay.orders.create(options);

    // Fixed database creation to match your schema structure
    const newPayment = await PaymentModel.create({
      orderId: order.id,
      price: {
        amount: product.price.amount, 
        currency: order.currency,
      },
      status: 'pending',
    });

    // Send response back to frontend
    res.status(201).json(order);

  } catch (error) {
    console.error("Order Creation Error:", error); // Good for debugging
    res.status(500).json({ error: 'Error creating order' });
  }
}

export async function verifyPayment(req, res) {
  const { razorpayOrderId, razorpayPaymentId, signature } = req.body;
  // Implement signature verification logic here using Razorpay's recommended method
    const secret = process.env.RAZORPAY_KEY_SECRET

  try {
    const { validatePaymentVerification } = require('../node_modules/razorpay/dist/utils/razorpay-utils.js')

    const result = validatePaymentVerification({ "order_id": razorpayOrderId, "payment_id": razorpayPaymentId }, signature, secret);
    if (result) {
      const payment = await PaymentModel.findOne({ orderId: razorpayOrderId });
      payment.paymentId = razorpayPaymentId;
      payment.signature = signature;
      payment.status = 'completed';
      await payment.save();
      res.json({ status: 'success' });
    } else {
      res.status(400).send('Invalid signature');
    }
  } catch (error) {
    console.log(error);
    res.status(500).send('Error verifying payment');
  }
}