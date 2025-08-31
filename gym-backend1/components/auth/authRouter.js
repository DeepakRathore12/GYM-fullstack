const express = require('express');
const router = express.Router();
const authController = require("./authController");
const { handler } = require('../../utils/handler');

// Pass the function REFERENCE, don’t call it
router.post("/register", handler(authController.register, (req,res) => [req, res]));
router.post("/verify-otp", handler(authController.verifyOtp, (req,res) => [req, res]));


router.post("/login", handler(authController.login, (req,res) => [req, res]));

module.exports = router;
