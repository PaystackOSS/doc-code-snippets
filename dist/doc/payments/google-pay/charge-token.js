const sh = `#!/bin/sh
url="https://api.paystack.co/google-pay/charge"
authorization="Authorization: Bearer YOUR_SECRET_KEY"
content_type="Content-Type: application/json"
# Replace PAYMENT_DATA_FROM_GOOGLE_PAY with the paymentData object from loadPaymentData()
data='{
  "reference": "TRANSACTION_REFERENCE",
  "paymentObject": PAYMENT_DATA_FROM_GOOGLE_PAY
}'

curl "$url" -H "$authorization" -H "$content_type" -d "$data" -X POST
`

const js = `const response = await fetch('https://api.paystack.co/google-pay/charge', {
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
`

const json = `{
  "status": "auth",
  "message": "Authentication required",
  "data": {
    "auth": "3DS",
    "redirectUrl": "https://standard.paystack.co/charge/auth/...",
    "reference": "TRANSACTION_REFERENCE",
    "transaction": "1234567890"
  }
}
`

export {sh, js, json}