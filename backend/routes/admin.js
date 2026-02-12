// ==========================================
// SULTAN: Admin Routes
// ==========================================

// Admin routes for user and system management

const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { isAdmin } = require('../middleware/roleCheck');
const { protect } = require('../middleware/auth'); // CHINGIZ: Auth middleware
const { adminLimiter } = require('../middleware/rateLimiter');

// All admin routes protected with auth + isAdmin middleware
// And have rate limiting

/**
 * @route   GET /api/admin/users
 * @desc    Get all users
 * @access  Admin only
 */
router.get('/users', protect, isAdmin, adminLimiter, adminController.getAllUsers);

/**
 * @route   GET /api/admin/users/:id
 * @desc    Get specific user
 * @access  Admin only
 */
router.get('/users/:id', protect, isAdmin, adminLimiter, adminController.getUserById);

/**
 * @route   PUT /api/admin/users/:id/role
 * @desc    Update user role (user/premium/admin)
 * @access  Admin only
 */
router.put('/users/:id/role', protect, isAdmin, adminLimiter, adminController.updateUserRole);

/**
 * @route   DELETE /api/admin/users/:id
 * @desc    Delete user
 * @access  Admin only
 */
router.delete('/users/:id', protect, isAdmin, adminLimiter, adminController.deleteUser);

/**
 * @route   GET /api/admin/tasks
 * @desc    Get all tasks from all users
 * @access  Admin only
 */
router.get('/tasks', protect, isAdmin, adminLimiter, adminController.getAllTasks);

/**
 * @route   DELETE /api/admin/tasks/:id
 * @desc    Delete any task (even not own)
 * @access  Admin only
 */
router.delete('/tasks/:id', protect, isAdmin, adminLimiter, adminController.deleteAnyTask);

/**
 * @route   GET /api/admin/stats
 * @desc    Get system statistics
 * @access  Admin only
 */
router.get('/stats', protect, isAdmin, adminLimiter, adminController.getSystemStats);

module.exports = router;
