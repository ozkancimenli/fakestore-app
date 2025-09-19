import { Modal, Button } from "react-bootstrap";

export default function ConfirmDeleteModal({
  show,
  onHide,
  onConfirm,
  itemLabel = "this item",
}) {
  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>Confirm Deletion</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        Are you sure you want to delete <strong>{itemLabel}</strong>?  
        (FakeStoreAPI will respond success, but actual data won’t change.)
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Cancel
        </Button>
        <Button variant="danger" onClick={onConfirm}>
          Delete
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
