import { useEffect, useState } from "react";
import {
  getAvailableDonations,
  claimDonation,
} from "../services/donationService";
import DashboardLayout from "../layouts/DashboardLayout";

function AvailableDonations() {
  const [donations, setDonations] = useState([]);

  useEffect(() => {
    fetchDonations();
  }, []);

  const fetchDonations = async () => {
    try {
      const data = await getAvailableDonations();
      setDonations(data.donations);
    } catch (error) {
      console.log(error);
    }
  };
  const handleClaim = async (id) => {
    try {
      await claimDonation(id);

      alert("Donation claimed successfully!");

      fetchDonations();
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <DashboardLayout role="ngo">
      <div>
        <h2 className="text-center mb-4">Available Donations</h2>

        <div className="container  px-4">
          {donations.map((donation) => (
            <div className="col-sm-10 col-md-6 col-lg-4 col-xl-4" key={donation._id}>
              <div className="card h-100 shadow-sm border-0">
                {donation.image?.url && (
                  <img
                    src={donation.image.url}
                    alt={donation.foodName}
                    className="card-img-top"
                    style={{
                      height: "200px",
                      objectFit: "cover",
                    }}
                  />
                )}

                <div className="card-body d-flex flex-column">
                  <h5 className="fw-bold">{donation.foodName}</h5>

                  <p className="mb-2">
                    <strong>Quantity:</strong> {donation.quantity}
                  </p>

                  <p className="mb-2">
                    <strong>Restaurant:</strong>
                    <br />
                    <span className="text-muted">
                      {donation.restaurant?.name}
                    </span>
                  </p>

                  <p className="mb-2">
                    <strong>Address:</strong>
                    <br />
                    <span className="text-muted">{donation.pickupAddress}</span>
                  </p>

                  <p className="mb-2">
                    <strong>Status:</strong>{" "}
                    <span
                      className={`badge ${
                        donation.status === "Available"
                          ? "bg-success"
                          : donation.status === "Claimed"
                            ? "bg-warning text-dark"
                            : "bg-secondary"
                      }`}
                    >
                      {donation.status}
                    </span>
                  </p>

                  <small className="text-muted mb-3">
                    <strong>Expires:</strong>{" "}
                    {new Date(donation.expiryTime).toLocaleString()}
                  </small>

                  <button
                    className="btn btn-success w-100 mt-auto"
                    onClick={() => handleClaim(donation._id)}
                  >
                    Claim Donation
                  </button>
                </div>
              </div>
            </div>
          ))}

          {donations.length === 0 && (
            <div className="col-12">
              <div className="alert alert-info text-center">
                No Available Donations
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

export default AvailableDonations;
