import axios from "axios";
import { useEffect, useState } from "react";
import { getCookie, server_url } from "../../Utils/Script";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Card, Button, Container, Row, Col, InputGroup, FormControl, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

function Indoor() {
    const [indoorPlants, setIndoorPlants] = useState([]);
    const [search, setSearch] = useState("");
    const navigate = useNavigate();

    const FetchIndoorPlants = async (query = "") => {
        try {
            const token = getCookie("token");
            const response = await axios.get(`${server_url}/search-indoor-plants?q=${query}`, {
                headers: { Authorization: `Bearer ${token}` },
            });

            console.log("🌿 Indoor Plants Response:", response.data);
            if (response.data) {
                setIndoorPlants(response.data.plants || response.data);
            } else {
                setIndoorPlants([]);
                toast.warning("No indoor plants found.");
            }
        } catch (error) {
            console.error("Error fetching indoor plants:", error);
            toast.error("Failed to fetch indoor plants.");
        }
    };

    useEffect(() => {
        FetchIndoorPlants();
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        FetchIndoorPlants(search);
    };

    const handleSeeDetails = (id) => {
        navigate(`/user/plant/${id}`);
    };

    return (
        <Container className="my-4">
            <h2 className="text-center mb-4 fw-bold">🏡 Indoor Plants</h2>
            <ToastContainer />

            {/* 🔍 Search Bar */}
            <Form onSubmit={handleSearch} className="mb-4 d-flex justify-content-center">
                <InputGroup style={{ maxWidth: "400px" }}>
                    <FormControl
                        placeholder="Search indoor plants..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <Button type="submit" variant="success">🔍</Button>
                </InputGroup>
            </Form>

            {/* 🌱 Plants Grid */}
            <Row className="g-4">
                {indoorPlants.length > 0 ? (
                    indoorPlants.map((plant) => (
                        <Col key={plant.id} xs={12} sm={6} md={4} lg={3}>
                            <Card
                                className="shadow-sm border-0 rounded-3 h-100"
                                style={{ transition: "transform 0.3s ease, box-shadow 0.3s ease" }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = "scale(1.03)";
                                    e.currentTarget.style.boxShadow = "0px 4px 15px rgba(0,0,0,0.2)";
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = "scale(1)";
                                    e.currentTarget.style.boxShadow = "none";
                                }}
                            >
                                <Card.Img
                                    variant="top"
                                    src={plant.image_url ? `${server_url}${plant.image_url}` : "/default-plant.jpg"}
                                    alt={plant.name}
                                    style={{ height: "180px", objectFit: "cover", borderTopLeftRadius: "12px", borderTopRightRadius: "12px" }}
                                />

                                <Card.Body className="d-flex flex-column justify-content-between">
                                    <div>
                                        <Card.Title className="fw-bold text-truncate" title={plant.name}>
                                            {plant.name}
                                        </Card.Title>
                                        <Card.Subtitle className="text-muted text-truncate mb-2" title={plant.scientific_name}>
                                            {plant.scientific_name}
                                        </Card.Subtitle>
                                        <Card.Text style={{ height: "70px", overflow: "hidden", textOverflow: "ellipsis" }}>
                                            {plant.description}
                                        </Card.Text>
                                    </div>

                                    <div>
                                        <p className="mb-2">
                                            <strong>Price:</strong>{" "}
                                            <span style={{ color: "green", fontWeight: "bold" }}>
                                                ₹{plant.rupey}
                                            </span>
                                        </p>
                                        <Button variant="success" className="w-100 mb-2">
                                            🛒 Buy Now
                                        </Button>
                                        <Button variant="success" className="w-100 mb-2" onClick={() => handleSeeDetails(plant.id)}>
                                            👁️ See More Details
                                        </Button>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))
                ) : (
                    <p className="text-center">No indoor plants available</p>
                )}
            </Row>
        </Container>
    );
}

export default Indoor;
