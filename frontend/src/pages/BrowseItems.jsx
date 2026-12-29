import { useEffect, useMemo, useState } from 'react';
import ItemList from '../components/ItemList';
import { deleteItem, getItems } from '../services/item.service';

export default function BrowseItems() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [type, setType] = useState('All');
  const [category, setCategory] = useState('All');
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    getItems()
      .then((data) => {
        if (active) setItems(data);
      })
      .catch((e) => {
        if (active) setError(e.message);
      });
    return () => { active = false; };
  }, []);

  const visibleItems = useMemo(() => items.filter((item) =>
    item.itemName.toLowerCase().includes(search.toLowerCase())
    && (type === 'All' || item.reportType === type)
    && (category === 'All' || item.category === category),
  ), [items, search, type, category]);

  const remove = async (id) => {
    if (!window.confirm('Delete this item report?')) return;
    try {
      await deleteItem(id);
      setItems((current) => current.filter((item) => item._id !== id));
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <section>
      <h1>Browse Items</h1>
      <div className="filters card">
        <input aria-label="Search item name" placeholder="Search by item name..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option>All</option><option>Lost</option><option>Found</option>
        </select>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>All</option>
          {['Electronics', 'ID Card', 'Books', 'Bags', 'Accessories', 'Other'].map((value) => (
            <option key={value}>{value}</option>
          ))}
        </select>
      </div>
      {error && <p className="error">{error}</p>}
      <ItemList items={visibleItems} onDelete={remove} />
    </section>
  );
}
