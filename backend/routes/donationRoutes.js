const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const uploadMiddleware = require("../middleware/uploadMiddleware");

const { addDonation } = require("../controllers/donation/donationController");
const { updateDonation } = require("../controllers/donation/updateDonationController");
const { deleteDonation } = require("../controllers/donation/deleteDonationController");
const { searchDonations } = require("../controllers/donation/searchController");
const { getMyDonations } = require("../controllers/donation/getMyDonationsController");
const { getDonationById } = require("../controllers/donation/getDonationByIdController");
const { ngoDashboard } = require("../controllers/dashboard/ngoDashboardController");
const { getAvailableDonations } = require("../controllers/donation/getAvailableDonationsController");
const { restaurantDashboard } = require("../controllers/dashboard/restaurantDashboardController");
const { claimDonation } = require("../controllers/claim/claimDonationController");
const { getMyClaimedDonations, } = require("../controllers/claim/myClaimedDonationsController");
const { getCompletedDonations, completeDonation } = require("../controllers/donation/completedDonationsController");
const { getRestaurantCompletedDonations, } = require("../controllers/donation/restaurantCompletedDonationsController");


router.post(
  "/add",
  authMiddleware,
  roleMiddleware("restaurant"),
  uploadMiddleware.single("image"),
  addDonation
);


router.get("/search", searchDonations);

router.get(
  "/my",
  authMiddleware,
  roleMiddleware("restaurant"),
  getMyDonations
);


// Keep this ABOVE "/:id"
router.get(
  "/dashboard",
  authMiddleware,
  roleMiddleware("restaurant"),
  restaurantDashboard
);


// NGO Dashboard
router.get(
  "/ngo-dashboard",
  authMiddleware,
  roleMiddleware("ngo"),
  ngoDashboard
);

router.get(
  "/available",
  authMiddleware,
  roleMiddleware("ngo"),
  getAvailableDonations
);

router.put(
  "/claim/:id",
  authMiddleware,
  roleMiddleware("ngo"),
  claimDonation
);

router.get(
  "/my-claimed",
  authMiddleware,
  roleMiddleware("ngo"),
  getMyClaimedDonations
);

router.put(
  "/complete/:id",
  authMiddleware,
  roleMiddleware("ngo"),
  completeDonation
);

router.get(
  "/completed",
  authMiddleware,
  roleMiddleware("ngo"),
  getCompletedDonations
);
router.get(
  "/restaurant-completed",
  authMiddleware,
  roleMiddleware("restaurant"),
  getRestaurantCompletedDonations
);


// Keep this BELOW "/dashboard"
router.get(
  "/:id",
  authMiddleware,
  roleMiddleware("restaurant"),
  getDonationById
);


router.put(
  "/update/:id",
  authMiddleware,
  roleMiddleware("restaurant"),
  uploadMiddleware.single("image"),
  updateDonation
);


router.delete(
  "/delete/:id",
  authMiddleware,
  roleMiddleware("restaurant"),
  deleteDonation
);

module.exports = router;