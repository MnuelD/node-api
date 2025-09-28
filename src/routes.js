const express = require('express');
const router = express.Router();
const userController = require('./controllers/userController');
const testController = require('./controllers/testController');

router.get('/test', testController.ping);

router.get('/users', userController.list);
router.post('/users', userController.register);

module.exports = router;
