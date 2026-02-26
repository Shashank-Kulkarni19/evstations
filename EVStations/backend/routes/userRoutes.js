const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const userController = require('../controllers/userController');
const auth = require('../middleware/auth');

// Register new user
router.post('/register',
    [
        body('name').trim().notEmpty(),
        body('email').isEmail(),
        body('password').isLength({ min: 6 }),
        body('phone').optional().trim(),
        body('vehicle').optional().trim()
    ],
    userController.register
);

// Login user
router.post('/login',
    [
        body('email').isEmail(),
        body('password').exists()
    ],
    userController.login
);

// Get user profile
router.get('/profile', auth, userController.getProfile);

// Update user profile
router.put('/profile',
    auth,
    [
        body('name').optional().trim().notEmpty(),
        body('phone').optional().trim(),
        body('vehicle').optional().trim()
    ],
    userController.updateProfile
);

// Change password
router.put('/change-password',
    auth,
    [
        body('currentPassword').exists(),
        body('newPassword').isLength({ min: 6 })
    ],
    userController.changePassword
);

// Add favorite station
router.post('/favorites/:stationId', auth, userController.addFavoriteStation);

// Remove favorite station
router.delete('/favorites/:stationId', auth, userController.removeFavoriteStation);

// Get favorite stations
router.get('/favorites', auth, userController.getFavoriteStations);

module.exports = router; 