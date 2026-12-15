#!/bin/sh
url="https://api.paystack.co/charge/submit_cvc"
authorization="Authorization: Bearer YOUR_SECRET_KEY"
content_type="Content-Type: application/json"
data='{ 
  "cvc": "123", 
  "reference": "apg8mnjf5yg7zp8"
}'

curl "$url" -H "$authorization" -H "$content_type" -d "$data" -X POST