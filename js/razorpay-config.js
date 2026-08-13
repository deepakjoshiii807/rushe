// Razorpay Configuration for RUSHÉ
// Test credentials for development/demo purposes

const RAZORPAY_CONFIG = {
    key_id: 'rzp_test_TPHRAmMefbe02w',
    key_secret: 'mRs3kkKML8CdyeeC8Nc2NjiX', // This should be kept secure on server-side in production
    
    // Default options for Razorpay checkout
    getDefaultOptions: function(orderData, amount) {
        return {
            key: this.key_id,
            amount: Math.round(amount * 100), // Amount in paise (multiply by 100 for INR)
            currency: 'INR',
            name: 'RUSHÉ',
            description: 'Luxury Fragrance Purchase',
            image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=100&h=100&fit=crop',
            theme: {
                color: '#D4AF37' // RUSHÉ gold accent color
            },
            modal: {
                ondismiss: function() {
                    if (typeof toast === 'function') {
                        toast('Payment cancelled');
                    }
                }
            }
        };
    },
    
    // Initialize Razorpay payment
    initPayment: function(orderData, amount, onSuccess, onFailure) {
        const options = this.getDefaultOptions(orderData, amount);
        
        // Add success handler
        options.handler = function(response) {
            if (onSuccess) {
                onSuccess(response);
            }
        };
        
        // Add prefill data if available
        if (orderData.name || orderData.email || orderData.phone) {
            options.prefill = {
                name: orderData.name || '',
                email: orderData.email || '',
                contact: orderData.phone || ''
            };
        }
        
        // Add order notes
        options.notes = {
            order_id: orderData.id,
            delivery_type: orderData.delivery || 'standard'
        };
        
        const rzp = new Razorpay(options);
        
        // Handle payment failure
        rzp.on('payment.failed', function(response) {
            if (onFailure) {
                onFailure(response);
            } else if (typeof toast === 'function') {
                toast('Payment failed: ' + response.error.description);
            }
        });
        
        // Open Razorpay checkout
        rzp.open();
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = RAZORPAY_CONFIG;
}