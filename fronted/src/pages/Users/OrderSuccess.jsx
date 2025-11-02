import { Container, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function OrderSuccess() {
  const navigate = useNavigate();

  return (
    <Container className="text-center my-5">
      <img
        src="https://cdn-icons-png.flaticon.com/512/845/845646.png"
        alt="success"
        width="120"
        className="mb-3"
      />
      <h2 className="text-success">Your Order Has Been Placed Successfully!</h2>
      <p>Thank you for shopping with Garden Gardener 🌿</p>
      <Button variant="success" onClick={() => navigate("/user/myplants")}>
        Go to My Orders
      </Button>
    </Container>
  );
}

export default OrderSuccess;
