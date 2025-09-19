import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Form, Button, Card, Alert } from "react-bootstrap";
import { ProductsAPI } from "../services/api";
import Loader from "../components/Loader";
import ErrorAlert from "../components/ErrorAlert";

export default function EditProduct() {
  const { id } = useParams();
  const [form, setForm] = useState({
    title: "",
    price: "",
    description: "",
    category: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    let mounted = true;
    ProductsAPI.get(id)
      .then((res) => {
        if (!mounted) return;
        const p = res.data;
        setForm({
          title: p.title,
          price: p.price,
          description: p.description,
          category: p.category,
        });
      })
      .catch(() => setError("Failed to load product."))
      .finally(() => setLoading(false));
    return () => {
      mounted = false;
    };
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");
    try {
      const payload = { ...form, price: Number(form.price) };
      const res = await ProductsAPI.update(id, payload);
      setMessage(
        `Updated! (Mock API) Title now: ${
          res.data?.title ?? form.title
        }. Changes won’t persist on reload.`
      );
    } catch {
      setError("Update failed. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loader />;
  if (error) return <ErrorAlert message={error} />;

  return (
    <Card className="mx-auto" style={{ maxWidth: 720 }}>
      <Card.Body>
        <Card.Title>Edit Product</Card.Title>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Title</Form.Label>
            <Form.Control
              name="title"
              value={form.title}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Price ($)</Form.Label>
            <Form.Control
              type="number"
              step="0.01"
              name="price"
              value={form.price}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={4}
              name="description"
              value={form.description}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Category</Form.Label>
            <Form.Control
              name="category"
              value={form.category}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <div className="d-flex gap-2">
            <Button type="submit" disabled={saving}>
              {saving ? "Saving…" : "Save Changes"}
            </Button>
          </div>
        </Form>

        {message && <Alert variant="success" className="mt-3">{message}</Alert>}
        {error && <Alert variant="danger" className="mt-3">{error}</Alert>}
        <Alert variant="warning" className="mt-3">
          API is mock: Updates won’t persist after page reload or refetch.
        </Alert>
      </Card.Body>
    </Card>
  );
}
