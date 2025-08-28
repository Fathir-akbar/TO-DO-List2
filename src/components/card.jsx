import Button from "./button";
import "./card.css"; // import css

function Card({ title, desc, status, onEdit, onDelete }) {
  return (
    <div className="card-container">
      <h3 className="card-title">{title}</h3>
      <p className="card-desc">{desc}</p>
      <p className="card-status">{status}</p>

      <div className="card-actions">
        <Button variant="warning" onClick={onEdit}>
          Edit
        </Button>
        <Button variant="danger" onClick={onDelete}>
          Hapus
        </Button>
      </div>
    </div>
  );
}

export default Card;