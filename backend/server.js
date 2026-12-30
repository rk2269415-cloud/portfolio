
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// GMAIL CONFIGURATION
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// CHECK GMAIL CONNECTION
transporter.verify((error, success) => {
    if (error) {
        console.log("Gmail Connection Failed:");
        console.log(error.message);
    } else {
        console.log("Gmail Connected Successfully!");
    }
});

// HOME ROUTE
app.get("/", (req, res) => {
    res.send("Portfolio Backend is Running!");
});

// CONTACT FORM API
app.post("/api/contact", (req, res) => {

    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
        return res.status(400).json({
            success: false,
            message: "All fields are required!"
        });
    }

    const sql = `
        INSERT INTO messages (name, email, subject, message)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [name, email, subject, message], async (err, result) => {

        if (err) {
            console.log("Database Error:", err);

            return res.status(500).json({
                success: false,
                message: "Database error!"
            });
        }

        try {

            // SEND GMAIL NOTIFICATION
            await transporter.sendMail({
                from: process.env.EMAIL_USER,
                to: process.env.EMAIL_USER,
                replyTo: email,
                subject: "New Portfolio Message: " + subject,

                text: `
New message received from your portfolio!

Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}
                `
            });

            console.log("Gmail Notification Sent Successfully!");

            return res.status(201).json({
                success: true,
                message: "Message sent successfully!"
            });

        } catch (error) {

            console.log("Email Error:", error.message);

            return res.status(500).json({
                success: false,
                message: "Message saved, but email notification failed."
            });
        }

    });

});

// START SERVER
app.listen(process.env.PORT || 5000, () => {
    console.log("Server running on port 5000");
});
