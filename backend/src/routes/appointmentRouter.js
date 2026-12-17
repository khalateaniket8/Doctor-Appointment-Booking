const express = require('express');
const router = express.Router();
const {bookAppointment} = require('../controller/appointmentController');
const {isAuthenticted} = require('../middleware/isAuthenticated');

router.route('/book-appointment').post(isAuthenticted, bookAppointment);

module.exports = router;