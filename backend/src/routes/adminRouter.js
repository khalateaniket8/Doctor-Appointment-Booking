const express = require('express');
const router = express.Router();
const {addDoctor, adminLogin, getAllDoctors} = require('../controller/adminController');
const multer = require('multer');
const {authAdmin} = require('../middleware/authAdmin');
const { checkAvailability } = require('../controller/doctorController');

const upload = multer({
    storage: multer.diskStorage({})
});

router.route('/add-doctor').post(authAdmin, upload.single('imageFile'),addDoctor);
router.route('/login').post(adminLogin);
router.route('/all-doctors').get(authAdmin, getAllDoctors);
router.route('/check-availability').post(authAdmin, checkAvailability);


module.exports = router;