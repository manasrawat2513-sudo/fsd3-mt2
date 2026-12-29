import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';

export default function ItemList({ items, onDelete }) {
  if (!items.length) return <p className="empty">No item reports match your selection.</p>;

  return (
    <div className="item-grid">
      {items.map((item) => (
        <article className="card item-card" key={item._id}>
          <div className="item-heading">
            <h3>{item.itemName}</h3>
            <StatusBadge status={item.status} />
          </div>
          <p>{item.description}</p>
          <div className="meta">
            <span>{item.reportType}</span><span>{item.category}</span><span>{item.location}</span>
          </div>
          <div className="card-actions">
            <Link className="button" to={`/items/${item._id}`}>View Details</Link>
            <button className="danger" onClick={() => onDelete(item._id)}>Delete</button>
          </div>
        </article>
      ))}
    </div>
  );
}
