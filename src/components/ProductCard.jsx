import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  const { id, title, image, price } = product;
  return (
    <Card className="h-100 shadow-sm">
      <Card.Img
        variant="top"
        src={image}
        alt={title}
        style={{ objectFit: "contain", height: 220 }}
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title className="fs-6" title={title}>
          {title.length > 60 ? title.slice(0, 57) + "…" : title}
        </Card.Title>
        <Card.Text className="fw-bold mb-3">${price}</Card.Text>
        <Button
          as={Link}
          to={`/products/${id}`}
          variant="primary"
          className="mt-auto"
        >
          View Details
        </Button>
      </Card.Body>
    </Card>
  );
}
