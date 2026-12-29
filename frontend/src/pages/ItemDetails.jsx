import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge';
import { deleteItem, getItem, updateItem } from '../services/item.service';

export default function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getItem(id).then(setItem).catch((e) => setError(e.message));
  }, [id]);

  const changeStatus = async (status) => {
    setSaving(true);
    try {
      setItem(await updateItem(id, { status }));
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    if (!window.confirm('Delete this item report?')) return;
    await deleteItem(id);
    navigate('/browse');
  };

  if (error) return <p className="error">{error}</p>;
  if (!item) return <p>Loading item details...</p>;

  return (
    <section>
      <h1>{item.itemName}</h1>
      <div className="card details">
        <div className="item-heading"><StatusBadge status={item.status} /><span>{item.reportType} report</span></div>
        <p>{item.description}</p>
        <dl>
          <div><dt>Category</dt><dd>{item.category}</dd></div>
          <div><dt>Location</dt><dd>{item.location}</dd></div>
          <div><dt>Report Date</dt><dd>{new Date(item.reportDate).toLocaleDateString()}</dd></div>
          <div><dt>Student</dt><dd>{item.studentName}</dd></div>
          <div><dt>Roll Number</dt><dd>{item.rollNumber}</dd></div>
          <div><dt>Contact</dt><dd>{item.contactEmail}</dd></div>
        </dl>
        <div className="status-actions">
          <span>Update status:</span>
          {['Open', 'Claimed', 'Returned'].map((status) => (
            <button key={status} disabled={saving || item.status === status} onClick={() => changeStatus(status)}>{status}</button>
          ))}
        </div>
        <button className="danger" onClick={remove}>Delete Report</button>
      </div>
    </section>
  );
}
