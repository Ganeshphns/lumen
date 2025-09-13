const express = require('express');
const {
  subscribePlan,
  getUserSubscriptions
} = require('../../controllers/user/use-controller');

const router = express.Router();

// User: subscribe to a plan
router.post('/subscribe', subscribePlan);

// User: get all subscriptions of a specific user
router.get('/user/:userId', getUserSubscriptions);

module.exports = router;
