// ==========================================
// SULTAN: Preferences Routes
// ==========================================

// User preferences routes

const express = require('express');
const router = express.Router();
const preferencesController = require('../controllers/preferencesController');
const { protect } = require('../middleware/auth'); // CHINGIZ: Auth middleware

/**
 * @route   GET /api/preferences
 * @desc    Get user preferences
 * @access  Private
 */
router.get('/', protect, preferencesController.getPreferences);

/**
 * @route   PUT /api/preferences
 * @desc    Update user preferences
 * @access  Private
 */
router.put('/', protect, preferencesController.updatePreferences);

/**
 * @route   POST /api/preferences/reset
 * @desc    Reset preferences to default
 * @access  Private
 */
router.post('/reset', protect, preferencesController.resetPreferences);

module.exports = router;
