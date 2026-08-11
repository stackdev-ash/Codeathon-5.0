const Donation = require("../../models/Donation");

const getCompletedDonations = async (req, res) => {
  try {
    const donations = await Donation.find({
      claimedBy: req.user.id,
      status: "Completed",
    });

    res.status(200).json({
      success: true,
      donations,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const completeDonation = async (req, res) => {
  try {
    const donation = await Donation.findOne({
      _id: req.params.id,
      claimedBy: req.user.id,
    });

    if (!donation) {
      return res.status(404).json({
        success: false,
        message: "Donation not found",
      });
    }

    if (donation.status !== "Claimed") {
      return res.status(400).json({
        success: false,
        message: "Only claimed donations can be completed",
      });
    }

    donation.status = "Completed";
    await donation.save();

    res.status(200).json({
      success: true,
      message: "Donation marked as completed",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { getCompletedDonations , completeDonation };