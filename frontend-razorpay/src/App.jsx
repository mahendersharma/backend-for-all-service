import React, { useState, useEffect } from 'react'
import axios from 'axios'

function App() {
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [paymentLoading, setPaymentLoading] = useState(false)

  useEffect(() => {
    axios.get('http://localhost:3000/api/products/item')
      .then(response => {
        setProduct(response.data.products)
      })
      .catch(error => {
        console.error('Error fetching product:', error)
      })
      .finally(() => setLoading(false))
  }, [])

  const handlePayment = async () => {
    try {
      // Step 1: Create order on backend
      const { data: order } = await axios.post("http://localhost:3000/api/payments/create-order");

      // Step 2: Razorpay options
      const options = {
        key: "YOUR_RAZORPAY_KEY_ID", 
        amount: order.amount,
        currency: order.currency,
        name: "My Company",
        description: "Test Transaction",
        order_id: order.id,
        handler: async function (response) {
          const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = response;
          try {
            await axios.post("http://localhost:3000/api/payments/verify", {
              razorpayOrderId: razorpay_order_id,
              razorpayPaymentId: razorpay_payment_id,
              signature: razorpay_signature,
            });
            alert("Payment successful!");
          } catch (err) {
            alert("Payment verification failed!");
          }
        },
        prefill: {
          name: "Test User",
          email: "test@example.com",
          contact: "9999999999"
        },
        theme: {
          color: "#da1b77"
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <p>Loading product...</p>

  return (
    <>
      <h1>Razorpay Payment Gateway Integration</h1>
      {product ? (
        <div>
          <h2>{product.name}</h2>
          <p>{product.description}</p>
          <p>Price: ₹{(product.price.amount / 100).toLocaleString('en-IN')}</p>
          <button onClick={handlePayment} disabled={paymentLoading}>
            {paymentLoading ? 'Processing...' : 'Buy Now'}
          </button>
        </div>
      ) : (
        <p>Product not found.</p>
      )}
    </>
  )
}

export default App