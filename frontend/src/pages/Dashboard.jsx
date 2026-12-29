import { useEffect, useState } from 'react';
import { getDashboard } from '../services/dashboard.service';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getDashboard().then(setStats).catch((e) => setError(e.message));
  }, []);

  return (
    <section>
      <h1>Dashboard</h1>
      <p className="subtitle">Live campus lost and found report statistics.</p>
      {error && <p className="error">{error}</p>}
      {stats ? (
        <div className="stats-grid">
          {[
            ['Total Reports', stats.total],
            ['Lost Items', stats.lost],
            ['Found Items', stats.found],
            ['Open Reports', stats.open],
            ['Returned Items', stats.returned],
          ].map(([label, value]) => (
            <article className="card stat" key={label}><strong>{value}</strong><span>{label}</span></article>
          ))}
        </div>
      ) : !error && <p>Loading dashboard...</p>}
    </section>
  );
}
