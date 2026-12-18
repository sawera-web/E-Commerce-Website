
const express = require("express");
const Product = require("../models/Product");

const router = express.Router();

function requireAdmin(req, res, next) {
    const adminKey = process.env.ADMIN_API_KEY;
    const providedKey = req.get("x-admin-key");

    if (!adminKey || providedKey !== adminKey) {
        return res.status(401).json({
            message: "Admin authorization required."
        });
    }

    next();
}

// All products
router.get("/", async (req, res) => {
    try {
        const products = await Product.find().sort({ createdAt: -1 });
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: "Unable to get products." });
    }
});

// Single product
router.get("/:id", async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ message: "Product not found." });
        }

        res.json(product);
    } catch (error) {
        res.status(400).json({ message: "Invalid product ID." });
    }
});

// Add product
router.post("/", requireAdmin, async (req, res) => {
    try {
        const { name, description, price, image, category, stock } = req.body;

        if (!name || price === undefined || !Number.isFinite(Number(price)) || Number(price) < 0) {
            return res.status(400).json({
                message: "Valid product name and price are required."
            });
        }

        const product = await Product.create({
            name,
            description,
            price: Number(price),
            image,
            category,
            stock
        });

        res.status(201).json(product);
    } catch (error) {
        res.status(400).json({ message: "Unable to add product." });
    }
});

// Update product
router.put("/:id", requireAdmin, async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!product) {
            return res.status(404).json({ message: "Product not found." });
        }

        res.json(product);
    } catch (error) {
        res.status(400).json({ message: "Unable to update product." });
    }
});

// Delete product
router.delete("/:id", requireAdmin, async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({ message: "Product not found." });
        }

        res.json({ message: "Product deleted successfully." });
    } catch (error) {
        res.status(400).json({ message: "Unable to delete product." });
    }
});

module.exports = router;
