const express = require('express');
const router = express.Router();
const verifyToken = require('../middlewares/verifyToken');
const verifyAdmin = require('../middlewares/verifyAdmin');
const { logout } = require('../controllers/adminController');

router.post('/logout', logout);

module.exports = router;