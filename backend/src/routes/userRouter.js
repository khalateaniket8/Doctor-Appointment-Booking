const express = require('express');
const router = express.Router();
const {registerUser, loginUser, logoutUser, getProfile, updateProfile} = require('../controller/userController');
const {isAuthenticted } = require('../middleware/isAuthenticated');
const multer = require('multer');

const upload = multer({
    storage: multer.diskStorage()
});

router.route('/register').post(registerUser);
router.route('/login').post(loginUser);
router.route('/logout').get(isAuthenticted , logoutUser);
router.route('/profile').get(isAuthenticted, getProfile);
router.route('/update').put(isAuthenticted,upload.single('image'), updateProfile);

module.exports = router;