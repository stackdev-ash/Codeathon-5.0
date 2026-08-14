import { useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import axios from "../api/axios";
import { Card, Form, Button } from "react-bootstrap";

function SearchDonations() {
  const [foodName, setFoodName] = useState("");
  const [donations, setDonations] = useState([]);

  const handleSearch = async () => {
    try {
      const response = await axios.get(
        `/donations/search?foodName=${foodName}`,
      );
      setDonations(response.data.donations);
    } catch (error) {
      console.error(error);
      alert("Search failed");
    }
  };

  return (
    <DashboardLayout>
      <h2 className="mb-4">Search Donations</h2>

      <div className="d-flex mb-4">
        <Form.Control
          type="text"
          placeholder="Enter food name..."
          value={foodName}
          onChange={(e) => setFoodName(e.target.value)}
        />
        <Button variant="success" className="ms-2" onClick={handleSearch}>
          Search
        </Button>
      </div>

      <div className="row">
        {donations.map((donation) => (
          <div className="col-md-6 col-lg-4" key={donation._id}>
            <Card className="h-100 shadow-sm border-0">
              {donation.image?.url && (
                <Card.Img
                  variant="top"
                  src={donation.image.url}
                  alt={donation.foodName}
                  style={{
                    height: "200px",
                    objectFit: "cover",
                  }}
                />
              )}

              <Card.Body className="d-flex flex-column">
                <Card.Title className="fw-bold">{donation.foodName}</Card.Title>

                <Card.Text className="mb-2">
                  <strong>Quantity:</strong> {donation.quantity}
                </Card.Text>

                <Card.Text className="mb-2">
                  <strong>Pickup:</strong>
                  <br />
                  <span className="text-muted">{donation.pickupAddress}</span>
                </Card.Text>

                <Card.Text className="mb-2">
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
                </Card.Text>

                <small className="text-muted mt-auto">
                  Expires: {new Date(donation.expiryTime).toLocaleString()}
                </small>
              </Card.Body>
            </Card>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}

export default SearchDonations;
