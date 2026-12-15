#!/bin/sh
url="https://api.paystack.co/google-pay/charge"
authorization="Authorization: Bearer YOUR_SECRET_KEY"
content_type="Content-Type: application/json"
# Replace PAYMENT_DATA_FROM_GOOGLE_PAY with the paymentData object from loadPaymentData()
data='{
  "reference": "TRANSACTION_REFERENCE",
  "paymentObject": PAYMENT_DATA_FROM_GOOGLE_PAY
}'

curl "$url" -H "$authorization" -H "$content_type" -d "$data" -X POST
