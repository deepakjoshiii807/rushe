# Razorpay Integration for RUSHÉ

## Overview
RUSHÉ now includes Razorpay payment integration for secure online payments. This integration supports card payments and UPI transactions using Razorpay's test environment.

## Test Credentials
- **Key ID**: `rzp_test_TPHRAmMefbe02w`
- **Key Secret**: `mRs3kkKML8CdyeeC8Nc2NjiX`

⚠️ **Important**: These are test credentials for development/demo purposes only.

## Features
- **Card Payments**: Secure credit/debit card processing
- **UPI Payments**: Direct UPI payment support
- **Cash on Delivery**: Traditional COD option (no payment processing)
- **Quick Buy**: Direct purchase from product pages
- **Checkout Flow**: Complete payment integration in checkout process

## Integration Points

### 1. Product Page - Quick Buy
- File: `product.html`
- Functionality: Instant purchase with Razorpay
- Triggers: "Buy Now" button click

### 2. Checkout Page - Full Payment Flow
- File: `checkout.html` 
- Functionality: Complete checkout with multiple payment options
- Payment Methods:
  - Card (via Razorpay)
  - UPI (via Razorpay)
  - Cash on Delivery (no payment gateway)

### 3. Configuration
- File: `js/razorpay-config.js`
- Centralized Razorpay configuration
- Reusable payment initialization functions

## Payment Flow

### Card/UPI Payments
1. User selects Card or UPI payment method
2. Clicks "Place Order" or "Buy Now"
3. Form validation occurs
4. Razorpay checkout opens with:
   - Amount in INR (converted to paise)
   - RUSHÉ branding and gold theme
   - Pre-filled user information (if available)
5. User completes payment in Razorpay modal
6. On success:
   - Payment ID stored with order
   - Order saved to localStorage
   - User redirected to confirmation page
7. On failure:
   - Error message displayed
   - User can retry payment

### Cash on Delivery
1. User selects COD payment method
2. Clicks "Place Order"
3. Order processed immediately without payment gateway
4. Order saved and user redirected to confirmation

## Technical Implementation

### Payment Data Structure
```javascript
{
  id: 'RUSHE-######', // Order ID
  razorpayPaymentId: 'pay_######', // Razorpay payment ID
  razorpayOrderId: 'order_######', // Razorpay order ID (if used)
  razorpaySignature: 'signature', // Payment signature
  paymentStatus: 'completed' | 'failed' | 'pending',
  paymentMethod: 'card' | 'upi' | 'cod',
  total: 0, // Amount in INR
  // ... other order details
}
```

### Security Considerations
- Test mode only - no real money transactions
- Key secret should be server-side in production
- Payment verification should be done server-side
- Order validation should occur on backend

### Currency and Amount
- All amounts are in Indian Rupees (INR)
- Razorpay expects amounts in paise (multiply by 100)
- Conversion handled automatically in integration

## Files Modified
1. `checkout.html` - Added Razorpay SDK and payment flow
2. `product.html` - Added quick buy with Razorpay
3. `js/razorpay-config.js` - New configuration file

## Testing
Use Razorpay's test cards for testing:
- **Success**: 4111 1111 1111 1111
- **Failure**: 4000 0000 0000 0002
- **CVV**: Any 3 digits
- **Expiry**: Any future date

## Production Considerations
For production deployment:
1. Replace test keys with live Razorpay keys
2. Implement server-side order creation
3. Add payment verification on backend
4. Implement webhook handling for payment status
5. Add proper error handling and logging
6. Ensure PCI DSS compliance if handling card data

## Support
This integration uses Razorpay's JavaScript SDK v1. For detailed documentation, visit:
https://razorpay.com/docs/payments/payment-gateway/web-integration/standard/