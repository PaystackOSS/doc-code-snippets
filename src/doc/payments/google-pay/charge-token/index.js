const response = await fetch('https://api.paystack.co/google-pay/charge', {
  method: 'POST',
  headers: {
    Authorization: 'Bearer YOUR_SECRET_KEY',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    reference: transactionReference,
    paymentObject: paymentData
  })
})

const result = await response.json()
