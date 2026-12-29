import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav>
      <div className="brand">Campus Lost & Found</div>
      <div className="nav-links">
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/report">Report Item</NavLink>
        <NavLink to="/browse">Browse Items</NavLink>
      </div>
    </nav>
  );
}
