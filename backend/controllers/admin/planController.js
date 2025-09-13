const Plan = require('../../models/Plan');

/**
 * @desc   Create a new plan  (Admin Only)
 * @route  POST /api/plans
 * @access Admin
 */
exports.createPlan = async (req, res) => {
  try {
    // req.body should contain: name, description, speed, quota, price, validity, isActive (optional)
    const newPlan = new Plan({
      name: req.body.name,
      description: req.body.description,
      speed: req.body.speed,
      quota: req.body.quota,
      price: req.body.price,
      validity: req.body.validity,
      isActive: req.body.isActive // optional, defaults to true
    });

    const savedPlan = await newPlan.save();

    res.status(201).json({
      success: true,
      message: 'Plan created successfully',
      data: savedPlan
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

/**
 * @desc   Get all plans
 * @route  GET /api/plans
 * @access Public (user can view)
 */
exports.getPlans = async (req, res) => {
  try {
    const plans = await Plan.find(); // fetch all plans
    res.status(200).json({
      success: true,
      count: plans.length,
      data: plans
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


/**
 * @desc   Get single plan by ID
 * @route  GET /api/plans/:id
 * @access Public
 */
exports.getPlanById = async (req, res) => {
  try {
    const plan = await Plan.findById(req.params.id);
    if (!plan) {
      return res.status(404).json({
        success: false,
        message: 'Plan not found'
      });
    }
    res.status(200).json({
      success: true,
      data: plan
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


/**
 * @desc   Update a plan
 * @route  PUT /api/plans/:id
 * @access Admin
 */
exports.updatePlan = async (req, res) => {
  try {
    const plan = await Plan.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!plan) return res.status(404).json({ success: false, message: 'Plan not found' });
    res.status(200).json({ success: true, data: plan });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

/**
 * @desc   Delete a plan
 * @route  DELETE /api/plans/:id
 * @access Admin
 */
exports.deletePlan = async (req, res) => {
  try {
    const plan = await Plan.findByIdAndDelete(req.params.id);
    if (!plan) return res.status(404).json({ success: false, message: 'Plan not found' });
    res.status(200).json({ success: true, message: 'Plan deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
