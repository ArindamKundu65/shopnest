// const express = require('express');
// const { registerUser, loginUser, getUsers } = require('../controllers/authController');
// const { protect } = require('../middleware/authMiddleware');
// const { admin } = require('../middleware/adminMiddleware');
// const router = express.Router();

// router.post('/register', registerUser);
// router.post('/login', loginUser);
// router.get('/users', protect, admin, getUsers);

// module.exports = router;


const express = require('express');

const {
  registerUser,
  verifyOTP,
  resendOTP,
  loginUser,
  getUsers
} = require('../controllers/authController');

const {
  protect
} = require('../middleware/authMiddleware');

const {
  admin
} = require('../middleware/adminMiddleware');

const router = express.Router();



// AUTH ROUTES

router.post('/register', registerUser);

router.post('/verify-otp', verifyOTP);

router.post('/resend-otp', resendOTP);

router.post('/login', loginUser);



// ADMIN ROUTE

router.get(
  '/users',
  protect,
  admin,
  getUsers
);

module.exports = router;