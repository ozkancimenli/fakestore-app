import { useEffect, useState } from "react";
import { Row, Col } from "react-bootstrap";
import { ProductsAPI } from "../services/api";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import ErrorAlert from "../components/ErrorAlert";

export default function ProductsList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    ProductsAPI.list()
      .then((res) => {
        if (mounted) setProducts(res.data);
      })
      .catch(() => setError("Failed to fetch products."))
      .finally(() => setLoading(false));
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) return <Loader />;
  if (error) return <ErrorAlert message={error} />;

  return (
    <>
      <h2 className="mb-4">Products</h2>
      <Row xs={1} sm={2} md={3} lg={4} className="g-4">
        {products.map((p) => (
          <Col key={p.id}>
            <ProductCard product={p} />
          </Col>
        ))}
      </Row>
    </>
  );
}
