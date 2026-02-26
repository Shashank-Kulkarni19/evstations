const Station = require('../models/Station');
const { validationResult } = require('express-validator');

// Get all stations
exports.getAllStations = async (req, res) => {
    try {
        const stations = await Station.find();
        res.json(stations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get nearby stations
exports.getNearbyStations = async (req, res) => {
    try {
        const { lat, lng, maxDistance = 10000 } = req.query; // maxDistance in meters

        const stations = await Station.find({
            location: {
                $near: {
                    $geometry: {
                        type: 'Point',
                        coordinates: [parseFloat(lng), parseFloat(lat)]
                    },
                    $maxDistance: parseInt(maxDistance)
                }
            }
        });

        res.json(stations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get station by ID
exports.getStationById = async (req, res) => {
    try {
        const station = await Station.findById(req.params.id);
        if (!station) {
            return res.status(404).json({ message: 'Station not found' });
        }
        res.json(station);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create new station
exports.createStation = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const station = new Station(req.body);
        await station.save();
        res.status(201).json(station);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update station
exports.updateStation = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const station = await Station.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!station) {
            return res.status(404).json({ message: 'Station not found' });
        }

        res.json(station);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete station
exports.deleteStation = async (req, res) => {
    try {
        const station = await Station.findByIdAndDelete(req.params.id);
        if (!station) {
            return res.status(404).json({ message: 'Station not found' });
        }
        res.json({ message: 'Station deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Add review to station
exports.addReview = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const station = await Station.findById(req.params.id);
        if (!station) {
            return res.status(404).json({ message: 'Station not found' });
        }

        station.reviews.push({
            user: req.user._id,
            rating: req.body.rating,
            comment: req.body.comment
        });

        // Update average rating
        const totalRating = station.reviews.reduce((sum, review) => sum + review.rating, 0);
        station.rating = totalRating / station.reviews.length;

        await station.save();
        res.json(station);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update station availability
exports.updateAvailability = async (req, res) => {
    try {
        const { availability } = req.body;
        const station = await Station.findByIdAndUpdate(
            req.params.id,
            { availability },
            { new: true }
        );

        if (!station) {
            return res.status(404).json({ message: 'Station not found' });
        }

        res.json(station);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}; 