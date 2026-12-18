
const express = require("express");
const router = express.Router();

const Order = require("../models/Order");

// Product prices match the existing Frontend/app.js
const products = [
    { id: 1, name: "Crochet Bag", price: 1250 },
    { id: 2, name: "Amigurumi Bear", price: 850 },
    { id: 3, name: "Tulip Bouquet", price: 950 },
    { id: 4, name: "Flower Keychain", price: 450 },
    { id: 5, name: "Crochet Teddy", price: 1100 },
    { id: 6, name: "Bucket Hat", price: 1100 },
    { id: 7, name: "Coaster Set", price: 600 },
    { id: 8, name: "Hair Scrunchies", price: 350 }
];

router.post("/", async (req, res) => {
    try {
        const {
            customerName,
            email,
            phone,
            address,
            items
        } = req.body;

        if (
            typeof customerName !== "string" ||
            !customerName.trim() ||
            typeof email !== "string" ||
            !email.trim() ||
            typeof phone !== "string" ||
            !phone.trim() ||
            typeof address !== "string" ||
            !address.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Please fill in all customer details."
            });
        }

        if (
            !Array.isArray(items) ||
            items.length === 0 ||
            items.length > 50
        ) {
            return res.status(400).json({
                success: false,
                message: "Your cart is empty or invalid."
            });
        }

        const orderItems = [];

        for (const item of items) {
            const productId = Number(item.productId);
            const quantity = Number(item.quantity);

            if (
                !Number.isInteger(productId) ||
                !Number.isInteger(quantity) ||
                quantity < 1 ||
                quantity > 100
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid product or quantity."
                });
            }

            const product = products.find(
                p => p.id === productId
            );

            if (!product) {
                return res.status(400).json({
                    success: false,
                    message: "Product not found."
                });
            }

            orderItems.push({
                productId: product.id,
                name: product.name,
                price: product.price,
                quantity: quantity
            });
        }

        const subtotal = orderItems.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
        );

        const shipping = subtotal > 0 ? 150 : 0;
        const total = subtotal + shipping;

        const order = await Order.create({
            customerName: customerName.trim(),
            email: email.trim(),
            phone: phone.trim(),
            address: address.trim(),
            items: orderItems,
            subtotal,
            shipping,
            total
        });

        return res.status(201).json({
            success: true,
            message: "Order placed successfully!",
            orderId: order._id,
            subtotal: order.subtotal,
            shipping: order.shipping,
            total: order.total,
            status: order.status
        });

    } catch (error) {
        console.error("Order error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to save order. Please check the backend terminal."
        });
    }
});

module.exports = router;
