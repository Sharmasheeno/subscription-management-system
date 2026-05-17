const Subscription = require("../model/Subscription");
const Customer = require("../model/customers");

const getSubscriptions = async (req, res) => {
  try {
    let subscriptions;

    if (req.user.role === "customer") {
      const ownCustomers = await Customer.find({ user: req.user._id }).select("_id");
      const customerIds = ownCustomers.map((c) => c._id);
      subscriptions = await Subscription.find({ customer: { $in: customerIds } }).populate("customer plan service");
    } else {
      subscriptions = await Subscription.find().populate("customer plan service");
    }

    res.json(subscriptions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createSubscription = async (req, res) => {
  try {
    const { customer, plan, service, startDate, endDate } = req.body;

    const subscription = await Subscription.create({
      customer,
      plan,
      service,
      startDate,
      endDate
    });

    res.status(201).json(subscription);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateSubscription = async (req, res) => {
  try {
    const subscription = await Subscription.findById(req.params.id);

    if (!subscription) {
      return res.status(404).json({ message: "Subscription not found" });
    }

    subscription.status = req.body.status || subscription.status;
    subscription.plan = req.body.plan || subscription.plan;
    subscription.service = req.body.service || subscription.service;
    subscription.endDate = req.body.endDate || subscription.endDate;

    const updatedSubscription = await subscription.save();

    res.json(updatedSubscription);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteSubscription = async (req, res) => {
  try {
    const subscription = await Subscription.findById(req.params.id);

    if (!subscription) {
      return res.status(404).json({ message: "Subscription not found" });
    }

    await subscription.deleteOne();

    res.json({ message: "Subscription deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getSubscriptions,
  createSubscription,
  updateSubscription,
  deleteSubscription
};