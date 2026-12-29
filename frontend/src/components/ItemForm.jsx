import { useState } from 'react';

const initialState = {
  itemName: '',
  description: '',
  reportType: 'Lost',
  category: 'Electronics',
  location: '',
  reportDate: new Date().toISOString().slice(0, 10),
  studentName: '',
  rollNumber: '',
  contactEmail: '',
};

export default function ItemForm({ onSubmit, submitting }) {
  const [form, setForm] = useState(initialState);

  const change = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const submit = async (event) => {
    event.preventDefault();
    await onSubmit(form);
    setForm(initialState);
  };

  return (
    <form className="card form-grid" onSubmit={submit}>
      <label>Item Name<input name="itemName" value={form.itemName} onChange={change} required /></label>
      <label>Report Type<select name="reportType" value={form.reportType} onChange={change}>
        <option>Lost</option><option>Found</option>
      </select></label>
      <label>Category<select name="category" value={form.category} onChange={change}>
        {['Electronics', 'ID Card', 'Books', 'Bags', 'Accessories', 'Other'].map((value) => (
          <option key={value}>{value}</option>
        ))}
      </select></label>
      <label>Location<input name="location" value={form.location} onChange={change} required /></label>
      <label>Report Date<input type="date" name="reportDate" value={form.reportDate} onChange={change} required /></label>
      <label>Student Name<input name="studentName" value={form.studentName} onChange={change} required /></label>
      <label>Roll Number<input name="rollNumber" value={form.rollNumber} onChange={change} required /></label>
      <label>Contact Email<input type="email" name="contactEmail" value={form.contactEmail} onChange={change} required /></label>
      <label className="full-width">Description<textarea name="description" value={form.description} onChange={change} required /></label>
      <button className="primary full-width" disabled={submitting} type="submit">
        {submitting ? 'Submitting...' : 'Submit Report'}
      </button>
    </form>
  );
}
