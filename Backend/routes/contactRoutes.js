
const express = require("express");
const Contact = require("../models/Contact");

const router = express.Router();

router.post("/", async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        if (
            !name?.trim() ||
            !email?.trim() ||
            !subject?.trim() ||
            !message?.trim()
        ) {
            return res.status(400).json({
                message: "Please fill in all fields."
            });
        }

        const newContact = new Contact({
            name,
            email,
            subject,
            message
        });

        await newContact.save();

        res.status(201).json({
            message: "Your message has been saved successfully."
        });
    } catch (error) {
        console.error("Contact form error:", error.message);

        res.status(500).json({
            message: "Unable to save your message. Please try again."
        });
    }
});

module.exports = router;
