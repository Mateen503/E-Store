const express = require('express');
const router = express.Router();
const stripe = require('stripe')('sk_test_51RrXFfK6gCneNPYohZTFxBQOVqa3k1tMm1xb2dXlAytkOQrhIzKhj3DNOnkUkvWpIl0udHYNEZDFt9iOehRUCo3R00TX7MNFNs');
const bodyParser = require('body-parser');
router.use(bodyParser.json());

router.post("/create-checkout-session", async (req,res)=>{
    const { cartItems} = req.body;

    try {
        const lineItems = cartItems.map(item => ({
            price_data: {
                currency: 'usd',
                product_data: {
                    name: item.name,
                    images: item.image ? [item.image] : [], // Handle missing image gracefully
                },
                unit_amount: item.price * 100,
            },
            quantity: item.quantity,
        }));
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: lineItems,
            mode: 'payment',
            success_url: 'http://localhost:4200/home/cart?status=success',
            cancel_url: 'http://localhost:4200/home/cart?status=cancel',
        });
        res.json({ id: session.id});
    } catch (error) {
        console.error('Error creating checkout session:', error);
        res.status(500).json({ error: 'Failed to create checkout session', details: error.message });
    }
});

module.exports = router;
