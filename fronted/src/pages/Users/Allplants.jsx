import axios from "axios";
import { useEffect, useState } from "react";
import { getCookie, server_url } from "../../Utils/Script";
import { toast, ToastContainer } from "react-toastify";
import {
  Card,
  Button,
  Container,
  Row,
  Col,
  InputGroup,
  FormControl,
  Form,
} from "react-bootstrap";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

function Allplants() {
  const [allplants, setAllPlants] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const navigate = useNavigate();

  // 🌿 Fetch All Plants
  const FetchAllPlants = async (query = "", categoryFilter = "All") => {
    try {
      const token = getCookie("token");
      const url = `${server_url}/search-plants?q=${query}&category=${categoryFilter}`;
      const response = await axios.get(url, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setAllPlants(response.data?.plants || []);
      if (!response.data?.plants?.length) toast.warning("No plants found.");
    } catch (error) {
      console.error("Error fetching plants:", error);
      toast.error("Failed to fetch plants.");
    }
  };

  useEffect(() => {
    FetchAllPlants();
  }, []);

  const handleSeeDetails = (id) => navigate(`/user/plant/${id}`);

  const handleSearch = (e) => {
    e.preventDefault();
    FetchAllPlants(search, category);
  };

  const handleCategoryChange = (e) => {
    setCategory(e.target.value);
    FetchAllPlants(search, e.target.value);
  };

  // ✅ Add to Cart
  const handleAddToCart = async (plant) => {
    try {
      const token = getCookie("token");
      const user_id = localStorage.getItem("user_id") || 1;

      await axios.post(
        `${server_url}/cart/add`,
        {
          user_id,
          plant_id: plant.id,
          plant_name: plant.name,
          image_url: plant.image_url ? `${server_url}${plant.image_url}` : "",
          amount: plant.rupey,
          quantity: 1,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success("✅ Added to cart!");
    } catch (error) {
      console.error("Error adding to cart:", error);
      toast.error("❌ Failed to add to cart");
    }
  };

  // ✅ Buy Now → navigate to Orders page with product data
 const handleBuyNow = (plant) => {
  const item = {
    plant_id: plant.id,
    product_name: plant.name,
    image_url: plant.image_url?.startsWith("http")
      ? plant.image_url
      : `${server_url}${plant.image_url}`,
    amount: plant.rupey,
    quantity: 1,
  };

  const token = getCookie("userToken");

  if (!token) {
    toast.warning("⚠️ Please login first!");
    navigate("/login");
    return;
  }

  // 👉 Orders Page पर navigate करना है
  navigate("/user/orders", { state: { items: [item], isBuyNow: true } });
};


  return (
    <Container className="my-4">
      <h2 className="text-center mb-4 fw-bold">🌿</h2>
      <div className="section-title-box center">
        <h5 className="section-subtitle">OUR GARDEN STORE</h5>
        <h2 className="section-title">Featured Products</h2>
      </div>

      <ToastContainer />

      {/* 🔍 Search + Filter */}
      <Form
        onSubmit={handleSearch}
        className="mb-4 d-flex flex-column flex-md-row justify-content-center align-items-center gap-2"
      >
        <InputGroup
          className="shadow-sm rounded-pill overflow-hidden"
          style={{ maxWidth: "400px" }}
        >
          <FormControl
            type="text"
            placeholder="Search plants, herbs, flowers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ border: "none", padding: "12px", fontSize: "1rem" }}
          />
          <Button
            type="submit"
            variant="success"
            style={{ borderRadius: 0, padding: "0 15px" }}
          >
            🔍
          </Button>
        </InputGroup>

        <Form.Select
          value={category}
          onChange={handleCategoryChange}
          style={{ maxWidth: "200px", borderRadius: "50px", padding: "10px" }}
        >
          <option value="All">All Categories</option>
          <option value="Indoor">Indoor</option>
          <option value="Outdoor">Outdoor</option>
          <option value="Herbs">Herbs</option>
          <option value="Flowering">Flowering</option>
        </Form.Select>
      </Form>

      {/* 🪴 Products Grid */}
      <Row className="g-4">
        {allplants.length ? (
          allplants.map((plant) => (
            <Col key={plant.id} xs={12} sm={6} md={4} lg={3}>
              <Card
                className="shadow-sm border-0 rounded-3 h-100"
                style={{
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.03)";
                  e.currentTarget.style.boxShadow =
                    "0px 4px 15px rgba(0,0,0,0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <Card.Img
                  variant="top"
                  src={
                    plant.image_url
                      ? `${server_url}${plant.image_url}`
                      : "/default-plant.jpg"
                  }
                  alt={plant.name}
                  style={{
                    height: "180px",
                    objectFit: "cover",
                    borderTopLeftRadius: "12px",
                    borderTopRightRadius: "12px",
                  }}
                />
                <Card.Body className="d-flex flex-column justify-content-between">
                  <div>
                    <Card.Title
                      className="fw-bold text-truncate"
                      title={plant.name}
                    >
                      {plant.name}
                    </Card.Title>
                    <Card.Subtitle
                      className="text-muted text-truncate mb-2"
                      title={plant.scientific_name}
                    >
                      {plant.scientific_name}
                    </Card.Subtitle>
                    <Card.Text
                      style={{
                        height: "70px",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {plant.description}
                    </Card.Text>
                  </div>

                  <div>
                    <p className="mb-2">
                      <strong>Price:</strong>{" "}
                      <span
                        style={{ color: "green", fontWeight: "bold" }}
                      >{`₹${plant.rupey}`}</span>
                    </p>

                    <Button
                      variant="outline-primary"
                      className="w-100 mb-2"
                      onClick={() => handleAddToCart(plant)}
                    >
                      ➕ Add to Cart
                    </Button>

                    <Button
                      variant="success"
                      className="w-100 mb-2"
                      onClick={() => handleBuyNow(plant)}
                    >
                      🛒 Buy Now
                    </Button>

                    <Button
                      variant="outline-success"
                      className="w-100"
                      onClick={() => handleSeeDetails(plant.id)}
                    >
                      👁️ See More Details
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))
        ) : (
          <p className="text-center">No plants found</p>
        )}
      </Row>
    </Container>
  );
}

export default Allplants;
