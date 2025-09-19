import { Button, Row, Col, Alert } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <Row className="align-items-center">
      <Col md={6} className="mb-4 mb-md-0">
        <h1 className="fw-bold">Welcome to FakeStore 🛍️</h1>
        <p className="lead">
          Browse products, view details, and try creating/updating/deleting via
          the test API.
        </p>
        <div className="d-flex gap-2">
          <Button as={Link} to="/products" variant="primary">
            Go to Products
          </Button>
          <Button as={Link} to="/add-product" variant="outline-secondary">
            Add Product
          </Button>
        </div>
        <Alert variant="info" className="mt-4">
          <strong>Heads up:</strong> FakeStoreAPI (https://fakestoreapi.com) is
          mock. POST/PUT/DELETE return success but don’t persist.
        </Alert>
      </Col>
      <Col md={6}>
        <img
          src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200&auto=format&fit=crop"
          alt="shopping"
          className="img-fluid rounded-3 shadow"
        />
      </Col>
    </Row>
  );
}
