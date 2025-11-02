import { useState, useEffect } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { server_url } from "../../Utils/Script";

function Cart() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);

  const user_id = 1; // Replace with logged-in user ID

  // Fetch cart from backend
  const fetchCart = async () => {
    try {
      const res = await axios.get(`${server_url}/cart/all?user_id=${user_id}`);
      setCartItems(res.data || []);
      console.log("Cart items:", res.data);
    } catch (err) {
      console.error("Error fetching cart:", err);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // Remove item from cart
  const handleRemoveItem = async (id) => {
    try {
      await axios.delete(`${server_url}/cart/delete/${id}`);
      setCartItems((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      console.error("Error removing item:", err);
    }
  };

  const handleBuyNow = (plant) => {
    const item = {
      plant_id: plant.id,
      product_name: plant.name,
      image_url: plant.image_url?.startsWith("http")
        ? plant.image_url
        : `${server_url}${plant.image_url}`,
      amount: plant.rupey || plant.amount,
      quantity: 1,
    };

    // Directly navigate (no token check)
    navigate("/user/orders", { state: { items: [item] } });
  };


  if (cartItems.length === 0)
    return (
      <Container className="my-4 text-center">
        <h2>Your Cart is Empty 🛒</h2>
        <Button onClick={() => navigate("/user/allplants")} variant="success">
          Go to Store
        </Button>
      </Container>
    );

  return (
    <Container className="my-4">
      <h2>🛒 Your Cart</h2>
      <Row className="g-4 my-2">
        {cartItems.map((item) => {
          // Fix image URL: use DB value directly
          const imageUrl = item.image_url.startsWith("http")
            ? item.image_url
            : `${server_url}/images/${item.image_url}`;

          console.log("Image URL:", imageUrl);

          return (
            <Col key={item.id} xs={12} md={6}>
              <Card className="shadow-sm">
                <Row className="g-0">
                  <Col xs={4}>
                    <Card.Img
                      src={imageUrl}
                      alt={item.name}
                      style={{ objectFit: "cover", height: "100%" }}
                    />
                  </Col>
                  <Col xs={8}>
                    <Card.Body>
                      <Card.Title>{item.name}</Card.Title>
                      <Card.Text>Price: ₹{item.amount || item.rupey}</Card.Text>
                      <Card.Text>Qty: {item.quantity}</Card.Text>
                      <Button
                        variant="danger"
                        size="sm"
                        className="me-2"
                        onClick={() => handleRemoveItem(item.id)}
                      >
                        Remove
                      </Button>
                      <Button
                        variant="success"
                        size="sm"
                        onClick={() => handleBuyNow(item)}
                      >
                        Buy Now
                      </Button>
                    </Card.Body>
                  </Col>
                </Row>
              </Card>
            </Col>
          );
        })}
      </Row>
    </Container>
  );
}

export default Cart;
