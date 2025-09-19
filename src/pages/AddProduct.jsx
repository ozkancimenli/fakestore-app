import { useState } from "react";
import { Form, Button, Card, Alert } from "react-bootstrap";
import { ProductsAPI } from "../services/api";

export default function AddProduct() {
  const [form, setForm] = useState({
    title: "",
    price: "",
    description: "",
    category: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");
    try {
      const payload = { ...form, price: Number(form.price) };
      const res = await ProductsAPI.create(payload);
      setMessage(
        `Created! New ID: ${res.data?.id ?? "(mock)"} — FakeStore does not persist.`
      );
      setForm({ title: "", price: "", description: "", category: "" });
    } catch {
      setError("Create failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="mx-auto" style={{ maxWidth: 720 }}>
      <Card.Body>
        <Card.Title>Add Product</Card.Title>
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
            <Button type="submit" disabled={loading}>
              {loading ? "Submitting…" : "Create"}
            </Button>
          </div>
        </Form>

        {message && <Alert variant="success" className="mt-3">{message}</Alert>}
        {error && <Alert variant="danger" className="mt-3">{error}</Alert>}
        <Alert variant="warning" className="mt-3">
          API is mock: Created product won’t appear in the list after refresh.
        </Alert>
      </Card.Body>
    </Card>
  );
}
