 import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { server_url } from "../../Utils/Script";
import { Card, Container, Button, Spinner } from "react-bootstrap";

function PlantDetails() {
  const { id } = useParams();
  const [plant, setPlant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPlant = async () => {
      try {
        const res = await axios.get(`${server_url}/fetch-plant/${id}`);
        if (res.data?.plant) {
          setPlant(res.data.plant);
        } else {
          setError("Plant not found.");
        }
      } catch (err) {
        console.error("Error fetching plant:", err);
        setError("Failed to fetch plant details.");
      } finally {
        setLoading(false);
      }
    };

    fetchPlant();
  }, [id]);

  if (loading) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" variant="success" />
        <p>Loading plant details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <p className="text-center mt-5 text-danger">
        {error}
      </p>
    );
  }

  return (
    <Container className="my-5">
      <Card className="shadow-lg border-0 p-4 rounded-4">
        <Card.Img
          variant="top"
          src={plant?.image_url ? `${server_url}${plant.image_url}` : "/default-plant.jpg"}
          alt={plant?.name || "Plant Image"}
          style={{ height: "300px", objectFit: "cover", borderRadius: "10px" }}
        />

        <Card.Body>
          <h2 className="fw-bold">{plant?.name || "Unnamed Plant"}</h2>
          <h5 className="text-muted">{plant?.scientific_name || "-"}</h5>
          <p className="mt-3">{plant?.description || "No description available."}</p>

          <p>
            <strong>Category:</strong> {plant?.category_name || "Uncategorized"}
          </p>
          <p>
            <strong>Price:</strong>{" "}
            <span style={{ color: "green" }}>₹{plant?.rupey || 0}</span>
          </p>

          <Button variant="success" className="mt-3 w-100">
            🛒 Add to Cart
          </Button>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default PlantDetails;
