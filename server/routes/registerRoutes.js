const express = require('express');
const router = express.Router();
const registrationController = require('../controllers/registrationController');
const roleCheck = require('../middlewares/roleCheck');
const protect = require('../middlewares/protect');

router.post('/', protect, registrationController.registerForEvent);
router.get('/my', protect, registrationController.getMyRegistrations);
router.get('/:id', registrationController.getRegistrationCount);
router.get('/event/:eventId', protect, roleCheck('clubhead'), registrationController.getEventRegistrations);
router.put('/:id/cancel', protect, roleCheck('clubhead'), registrationController.cancelRegistration);

module.exports = router;