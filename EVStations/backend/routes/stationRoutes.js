const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const stationController = require('../controllers/stationController');
const auth = require('../middleware/auth');

// Get all stations
router.get('/', stationController.getAllStations);

// Get nearby stations
router.get('/nearby', stationController.getNearbyStations);

// Get station by ID
router.get('/:id', stationController.getStationById);

// Create new station (admin only)
router.post('/',
    auth,
    [
        body('name').trim().notEmpty(),
        body('location.coordinates').isArray(),
        body('address').trim().notEmpty(),
        body('connectors').isArray(),
        body('power').isNumeric(),
        body('operatingHours').trim().notEmpty(),
        body('pricePerKwh').isNumeric()
    ],
    stationController.createStation
);

// Update station (admin only)
router.put('/:id',
    auth,
    [
        body('name').optional().trim().notEmpty(),
        body('location.coordinates').optional().isArray(),
        body('address').optional().trim().notEmpty(),
        body('connectors').optional().isArray(),
        body('power').optional().isNumeric(),
        body('operatingHours').optional().trim().notEmpty(),
        body('pricePerKwh').optional().isNumeric()
    ],
    stationController.updateStation
);

// Delete station (admin only)
router.delete('/:id', auth, stationController.deleteStation);

// Add review to station
router.post('/:id/reviews',
    auth,
    [
        body('rating').isInt({ min: 1, max: 5 }),
        body('comment').optional().trim()
    ],
    stationController.addReview
);

// Update station availability (admin only)
router.patch('/:id/availability', auth, stationController.updateAvailability);

module.exports = router; 