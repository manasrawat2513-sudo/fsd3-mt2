import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ItemForm from '../components/ItemForm';
import { createItem } from '../services/item.service';

export default function ReportItem() {
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const submit = async (item) => {
    setSubmitting(true);
    setMessage('');
    try {
      await createItem(item);
      navigate('/browse');
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section>
      <h1>Report a Lost or Found Item</h1>
      <p className="subtitle">Provide accurate details to help reunite items with their owners.</p>
      {message && <p className="error">{message}</p>}
      <ItemForm onSubmit={submit} submitting={submitting} />
    </section>
  );
}
