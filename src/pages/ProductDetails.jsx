import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { Row, Col, Button, Badge, Alert } from "react-bootstrap";
import { ProductsAPI } from "../services/api";
import Loader from "../components/Loader";
import ErrorAlert from "../components/ErrorAlert";
import ConfirmDeleteModal from "../components/ConfirmDeleteModal";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showDelete, setShowDelete] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let mounted = true;
    ProductsAPI.get(id)
      .then((res) => {
        if (mounted) setProduct(res.data);
      })
      .catch(() => setError("Failed to fetch product."))
      .finally(() => setLoading(false));
    return () => {
      mounted = false;
    };
  }, [id]);

  const handleDelete = async () => {
    try {
      await ProductsAPI.remove(id);
      setShowDelete(false);
      navigate("/products", { replace: true, state: { deleted: true } });
    } catch {
      setMessage("Delete failed. Please try again.");
    }
  };

  if (loading) return <Loader />;
  if (error) return <ErrorAlert message={error} />;
  if (!product) return null;

  return (
    <>
      <Row className="gy-4">
        <Col md={5}>
          <img
            src={product.image}
            alt={product.title}
            className="img-fluid bg-white p-3 rounded shadow"
            style={{ objectFit: "contain", maxHeight: 400 }}
          />
        </Col>
        <Col md={7}>
          <h2>{product.title}</h2>
          <div className="mb-2">
            <Badge bg="secondary" className="me-2 text-capitalize">
              {product.category}
            </Badge>
            <Badge bg="success">${product.price}</Badge>
          </div>
          <p className="lead">{product.description}</p>

          <div className="d-flex gap-2 mt-3">
            <Button
              variant="primary"
              onClick={() => setMessage("Added to cart (demo).")}
            >
              Add to Cart
            </Button>
            <Button
              as={Link}
              to={`/edit-product/${product.id}`}
              variant="outline-secondary"
            >
              Edit
            </Button>
            <Button variant="danger" onClick={() => setShowDelete(true)}>
              Delete
            </Button>
          </div>

          {message && (
            <Alert variant="info" className="mt-3">
              {message}
            </Alert>
          )}
          <Alert variant="warning" className="mt-3">
            POST/PUT/DELETE succeed but do <strong>not</strong> persist on
            FakeStoreAPI.
          </Alert>
        </Col>
      </Row>

      <ConfirmDeleteModal
        show={showDelete}
        onHide={() => setShowDelete(false)}
        onConfirm={handleDelete}
        itemLabel={product.title}
      />
    </>
  );
}
