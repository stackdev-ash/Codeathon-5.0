const Donation = require("../../models/Donation");

const searchDonations = async (req, res) => {
  try {
    const { foodName, location, status } = req.query;

    const query = {};

    if (foodName) {
      query.foodName = {
        $regex: foodName,
        $options: "i",
      };
    }

    if (location) {
      query.pickupAddress = {
        $regex: location,
        $options: "i",
      };
    }

    if (status) {
      query.status = status;
    }

    const donations = await Donation.find(query).populate(
      "restaurant",
      "name email"
    );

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

module.exports = {
  searchDonations,
};