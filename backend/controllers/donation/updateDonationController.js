const Donation = require("../../models/Donation");
const cloudinary = require("../../config/cloudinary");

const updateDonation = async (req, res) => {
  try {
    const { id } = req.params;

    const existingDonation = await Donation.findOne({
      _id: id,
      restaurant: req.user.id,
    });

    if (!existingDonation) {
      return res.status(404).json({
        success: false,
        message: "Donation not found or you are not authorized to update it.",
      });
    }

    const updateData = {
      ...req.body,
    };

    if (req.file) {
      if (existingDonation.image?.public_id) {
        await cloudinary.uploader.destroy(existingDonation.image.public_id);
      }

      updateData.image = {
        url: req.file.path,
        public_id: req.file.filename,
      };
    }

    const donation = await Donation.findOneAndUpdate(
      id,
      updateData,
      {
        new: true,
      }
    );

    res.status(200).json({
      success: true,
      message: "Donation updated successfully",
      donation,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  updateDonation,
};