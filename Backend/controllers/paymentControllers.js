const Payment = require("../model/payment");
const Customer = require("../model/customers");

const getPayments = async (req, res) => {
  try {
    let payments;

    if (req.user.role === "customer") {
      const ownCustomers = await Customer.find({ user: req.user._id }).select("_id");
      const customerIds = ownCustomers.map((c) => c._id);
      payments = await Payment.find({ customer: { $in: customerIds } }).populate("customer subscription");
    } else {
      payments = await Payment.find().populate("customer subscription");
    }

    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createPayment = async (req, res) => {
  try {
    const { customer, subscription, amount, method, status } = req.body;

    const payment = await Payment.create({
      customer,
      subscription,
      amount,
      method,
      status
    });

    res.status(201).json(payment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updatePayment = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id);

    if (!payment) {
      return res.status(404).json({ message: "Payment not found" });
    }

    payment.amount = req.body.amount ?? payment.amount;
    payment.method = req.body.method || payment.method;
    payment.status = req.body.status || payment.status;

    const updatedPayment = await payment.save();

    res.json(updatedPayment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deletePayment = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id);

    if (!payment) {
      return res.status(404).json({ message: "Payment not found" });
    }

    await payment.deleteOne();

    res.json({ message: "Payment deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getPayments,
  createPayment,
  updatePayment,
  deletePayment
};