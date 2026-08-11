const Donation = require("../../models/Donation");

// Add Donation
const addDonation = async (req, res) => {
  try {
    console.log(req.file);
console.log(req.body);
    const donation = await Donation.create({
      restaurant: req.user.id,
      ...req.body,
      image: req.file
        ? {
          url: req.file.path,
          public_id: req.file.filename,
        }
        : undefined,
    });

    res.status(201).json({
      success: true,
      message: "Donation added successfully",
      donation,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  addDonation,
};