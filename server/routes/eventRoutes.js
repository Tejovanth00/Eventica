const express = require('express');
const router = express.Router();
const eventController = require('../controllers/eventController');
const protect = require('../middlewares/protect');   
const roleCheck = require('../middlewares/roleCheck');

router.post('/', protect, roleCheck('clubhead'), eventController.createEvent);
router.get('/my', protect, roleCheck('clubhead'), eventController.getMyEvents);
router.get('/', eventController.getAllEvents);
router.get('/:id', eventController.getEventById);
router.put('/:id', protect, roleCheck('clubhead'), eventController.updateEvent);
router.put('/:id/cancel', protect, roleCheck('clubhead'), eventController.cancelEvent);

module.exports = router;
