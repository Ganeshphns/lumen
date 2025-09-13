const Subscription = require('../../models/Subscription');
const Plan = require('../../models/Plan'); // assuming you have a Plan model
const User = require('../../models/User');



// Subscribe to a plan
const subscribePlan = async (req, res) => {
  try {
    const { userId, planId, autoRenew } = req.body;

    // Validate plan
    const plan = await Plan.findById(planId);
    if (!plan) {
      return res.status(404).json({ message: 'Plan not found' });
    }

    // Check if user already has an active subscription for this plan
    const existingSubscription = await Subscription.findOne({
      userId,
      planId,
      status: 'active'
    });

    if (existingSubscription) {
      return res.status(400).json({ message: 'You already have an active subscription for this plan' });
    }

    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(startDate.getDate() + plan.validity);

    const subscription = await Subscription.create({
      userId,
      planId,
      startDate,
      endDate,
      autoRenew: autoRenew || false
    });

    res.status(201).json({
      message: 'Subscription successful',
      subscription
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get all subscriptions of a user
const getUserSubscriptions = async (req, res) => {
  try {
    const { userId } = req.params;

    const subscriptions = await Subscription.find({ userId })
      .populate('planId', 'name description price speed dataQuota validity')
      .sort({ createdAt: -1 });

    res.status(200).json({ subscriptions });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  subscribePlan,
  getUserSubscriptions
};
