import { useState, useEffect } from "react";
import axios from "axios";
import { Container, Card, ProgressBar, Row, Col, Badge } from "react-bootstrap";
import { server_url } from "../../Utils/Script";

function MyPlants() {
  const [orders, setOrders] = useState([]);
  const user_id = localStorage.getItem("user_id") || 1;

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get(`${server_url}/orders/user/${user_id}`);
        setOrders(res.data || []);
      } catch (err) {
        console.error("Error fetching orders:", err);
      }
    };
    fetchOrders();
  }, []);

  const getProgress = (status) => {
    switch (status) {
      case "Placed": return 25;
      case "Packed": return 50;
      case "Shipped": return 75;
      case "Delivered": return 100;
      default: return 10;
    }
  };

  return (
    <Container className="my-4">
      <h2 className="text-center mb-4">📦 My Orders</h2>

      {orders.length === 0 && <p>No orders found.</p>}

      {orders.map((order) => (
        <Card key={order.id} className="my-3 p-3 shadow-sm">
          <Row>
            <Col md={8}>
              <h5>🆔 Order ID: #{order.id}</h5>
              <p>
                <strong>Address:</strong> {order.address}
              </p>
              <p>
                <strong>Total:</strong> ₹{order.total_amount}
              </p>
              <p>
                <strong>Date:</strong>{" "}
                {new Date(order.created_at).toLocaleDateString()}
              </p>
              <p>
                <strong>Status:</strong>{" "}
                <Badge bg={
                  order.status === "Delivered" ? "success" :
                  order.status === "Shipped" ? "info" :
                  order.status === "Packed" ? "warning" : "secondary"
                }>
                  {order.status}
                </Badge>
              </p>
              <ProgressBar
                now={getProgress(order.status)}
                label={`${getProgress(order.status)}%`}
                className="my-2"
              />
            </Col>

            <Col md={4}>
              {order.items.map((item, i) => (
                <div key={i} className="d-flex align-items-center mb-2">
                  <img
                    src={item.image_url?.startsWith("http")
                      ? item.image_url
                      : `${server_url}${item.image_url}`}
                    alt={item.plant_name}
                    style={{
                      width: "60px",
                      height: "60px",
                      objectFit: "cover",
                      borderRadius: "10px",
                      marginRight: "10px",
                    }}
                  />
                  <div>
                    <strong>{item.plant_name}</strong>
                    <p className="m-0 text-muted">
                      Qty: {item.quantity} × ₹{item.amount}
                    </p>
                  </div>
                </div>
              ))}
            </Col>
          </Row>
        </Card>
      ))}
    </Container>
  );
}

export default MyPlants;
