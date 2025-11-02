import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import { server_url } from "../../Utils/Script";
import { Container, Card, Row, Col, Button, Form } from "react-bootstrap";
import { toast } from "react-toastify";

function Orders() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [items, setItems] = useState(state?.items || []);
  const [total, setTotal] = useState(0);

  // ✅ Customer Details
  const [customer, setCustomer] = useState({
    firstName: "",
    lastName: "",
    address: "",
    pincode: "",
    landmark: "",
  });

  // 💳 Payment Details
  const [paymentMethod, setPaymentMethod] = useState("");
  const [upiId, setUpiId] = useState("");
  const [bankName, setBankName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");

  // 🧮 Auto-calculate total
  useEffect(() => {
    const totalAmount = items.reduce(
      (sum, item) => sum + item.amount * item.quantity,
      0
    );
    setTotal(totalAmount);
  }, [items]);

  // 🧱 Quantity Increase/Decrease
  const updateQuantity = (index, type) => {
    setItems((prev) =>
      prev.map((item, i) =>
        i === index
          ? {
              ...item,
              quantity:
                type === "inc"
                  ? item.quantity + 1
                  : item.quantity > 1
                  ? item.quantity - 1
                  : 1,
            }
          : item
      )
    );
  };

  //  Place Order
 const handlePlaceOrder = async () => {
  try {
    const user_id = localStorage.getItem("user_id") || 1;

    if (!customer.address) {
      toast.warning("📦 Please enter your delivery address!");
      return;
    }

    if (state?.isBuyNow) {
      // ⚡ Buy Now ke liye pehle product ko cart me temporarily add karenge
      await axios.post(`${server_url}/cart/add`, {
        user_id,
        plant_id: state.items[0].plant_id,
        quantity: state.items[0].quantity,
        amount: state.items[0].amount,
      });
    }

    // ⚙️ Ab order create karo (backend same rahega)
    await axios.post(`${server_url}/orders/create`, {
      user_id,
      address: customer.address,
    });

    toast.success("✅ Order Placed Successfully!");
    navigate("/user/ordersuccess");
  } catch (err) {
    console.error("Error placing order:", err);
    toast.error("❌ Failed to place order!");
  }
};




  // 🛒 Empty Cart
  if (!items.length) {
    return (
      <Container className="text-center mt-5">
        <h2>No items found!</h2>
        <Button onClick={() => navigate("/user/allplants")} variant="success">
          Go Back to Store
        </Button>
      </Container>
    );
  }

  return (
    <Container className="my-4">
      <h2 className="text-center mb-4" style={{ color: "#2874f0" }}>
        🛍️ Checkout Summary
      </h2>

      {/* Product List */}
      <Row className="g-3 my-3">
        {items.map((item, index) => (
          <Col key={index} xs={12} md={6}>
            <Card className="shadow-sm border-0 rounded-3">
              <Row className="g-0">
                <Col xs={4}>
                  <Card.Img
                    variant="top"
                    src={
                      item.image_url?.startsWith("http")
                        ? item.image_url
                        : `${server_url}${item.image_url}`
                    }
                    alt={item.product_name}
                    style={{
                      height: "180px",
                      objectFit: "cover",
                      borderRadius: "8px 0 0 8px",
                    }}
                  />
                </Col>
                <Col xs={8}>
                  <Card.Body>
                    <Card.Title>{item.product_name}</Card.Title>
                    <Card.Text>Price: ₹{item.amount}</Card.Text>
                    <div className="d-flex align-items-center mb-2">
                      <Button
                        variant="outline-secondary"
                        size="sm"
                        onClick={() => updateQuantity(index, "dec")}
                      >
                        ➖
                      </Button>
                      <span className="mx-3">{item.quantity}</span>
                      <Button
                        variant="outline-secondary"
                        size="sm"
                        onClick={() => updateQuantity(index, "inc")}
                      >
                        ➕
                      </Button>
                    </div>
                    <Card.Text>
                      Subtotal: ₹{item.amount * item.quantity}
                    </Card.Text>
                  </Card.Body>
                </Col>
              </Row>
            </Card>
          </Col>
        ))}
      </Row>

      <hr />
      <Row className="align-items-center">
        <Col xs={6}>
          <h4 className="text-start text-primary fw-bold">
            Total Quantity: {items.reduce((sum, item) => sum + item.quantity, 0)}
          </h4>
        </Col>
        <Col xs={6}>
          <h4 className="text-end text-success fw-bold">
            Total Amount: ₹{total}
          </h4>
        </Col>
      </Row>
      <hr />

      {/* 🚚 Customer Details */}
      <h5 className="mt-4" style={{ color: "#2874f0" }}>
        🚚 Delivery Details
      </h5>
      <Form className="my-3">
        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>First Name</Form.Label>
              <Form.Control
                type="text"
                value={customer.firstName}
                onChange={(e) =>
                  setCustomer({ ...customer, firstName: e.target.value })
                }
                placeholder="Enter your first name"
              />
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Last Name</Form.Label>
              <Form.Control
                type="text"
                value={customer.lastName}
                onChange={(e) =>
                  setCustomer({ ...customer, lastName: e.target.value })
                }
                placeholder="Enter your last name"
              />
            </Form.Group>
          </Col>
        </Row>

        <Form.Group className="mb-3">
          <Form.Label>Full Address</Form.Label>
          <Form.Control
            as="textarea"
            rows={2}
            value={customer.address}
            onChange={(e) =>
              setCustomer({ ...customer, address: e.target.value })
            }
            placeholder="Flat no, street, city, state"
          />
        </Form.Group>

        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Pincode</Form.Label>
              <Form.Control
                type="text"
                value={customer.pincode}
                onChange={(e) =>
                  setCustomer({ ...customer, pincode: e.target.value })
                }
                placeholder="Enter pincode"
              />
            </Form.Group>
          </Col>

          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Landmark</Form.Label>
              <Form.Control
                type="text"
                value={customer.landmark}
                onChange={(e) =>
                  setCustomer({ ...customer, landmark: e.target.value })
                }
                placeholder="Nearby landmark (optional)"
              />
            </Form.Group>
          </Col>
        </Row>
      </Form>

      {/* 💳 Payment Method */}
      <h5 className="mt-4" style={{ color: "#2874f0" }}>
        💳 Select Payment Method
      </h5>
      <Form.Group className="mb-3">
        <div>
          <Form.Check
            type="radio"
            label="💰 Cash on Delivery"
            name="paymentMethod"
            value="cash"
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          <Form.Check
            type="radio"
            label="💳 Net Banking"
            name="paymentMethod"
            value="netbanking"
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          {paymentMethod === "netbanking" && (
            <Form.Select className="mt-2">
              <option>Select Bank</option>
              <option>HDFC Bank</option>
              <option>ICICI Bank</option>
              <option>State Bank of India</option>
            </Form.Select>
          )}
          <Form.Check
            type="radio"
            label="📱 UPI Payment"
            name="paymentMethod"
            value="upi"
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          {paymentMethod === "upi" && (
            <Form.Control
              className="mt-2"
              placeholder="Enter your UPI ID (e.g. name@upi)"
            />
          )}
        </div>
        <Button
          variant="success"
          className="w-100 py-2 mt-3 fw-bold"
          style={{
            backgroundColor: "#2874f0",
            border: "none",
            fontSize: "1.1rem",
          }}
          onClick={handlePlaceOrder}
        >
          🚀 Place Order
        </Button>
      </Form.Group>
    </Container>
  );
}

export default Orders;
