const AdminModel = require('../models/admin.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-this-in-production-please-codebug-hackathon-2026';

class AdminController {

    // Login
    static async login(req, res) {
        try {
            const { username, password } = req.body;

            // Find user
            const admin = await AdminModel.findOne({ username });
            if (!admin) {
                return res.status(401).json({
                    success: false,
                    message: 'Invalid credentials'
                });
            }

            // Verify password
            const isMatch = await bcrypt.compare(password, admin.password);
            if (!isMatch) {
                return res.status(401).json({
                    success: false,
                    message: 'Invalid credentials'
                });
            }

            // Generate Token
            const token = jwt.sign(
                { id: admin._id, username: admin.username, role: admin.role },
                JWT_SECRET,
                { expiresIn: '2h' }
            );

            res.status(200).json({
                success: true,
                message: 'Login successful',
                token,
                user: {
                    username: admin.username,
                    role: admin.role
                }
            });

        } catch (error) {
            console.error("Login error:", error);
            res.status(500).json({
                success: false,
                message: 'Server error'
            });
        }
    }

    // Create initial admin (Run this once or protect heavily)
    static async createAdmin(req, res) {
        try {
            const count = await AdminModel.countDocuments();
            if (count > 0) {
                return res.status(403).json({ success: false, message: "Admin already exists. Only one allowed." });
            }

            const { username, password } = req.body;

            // Hash password
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);

            const newAdmin = await AdminModel.create({
                username,
                password: hashedPassword
            });

            res.status(201).json({
                success: true,
                message: "Admin created successfully"
            });

        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        }
    }

    // Updates password
    static async changePassword(req, res) {
        // This would require middleware auth in a real route
        // For now we assume the user is valid if they hit this endpoint with a valid token
        // But we will just focus on login flow for now.
    }
}

module.exports = AdminController;
