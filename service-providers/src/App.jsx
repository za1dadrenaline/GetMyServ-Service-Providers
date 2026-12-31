import React, { useEffect, useMemo, useState } from 'react';
import { filterProviders } from '../shared/filter.js';

const categories = {
  Cleaning: { symbol: 'CL', color: 'teal' },
  Plumbing: { symbol: 'PL', color: 'blue' },
  Electrical: { symbol: 'EL', color: 'amber' },
  'AC Repair': { symbol: 'AC', color: 'indigo' },
  Painting: { symbol: 'PA', color: 'rose' },
};

function SearchIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></svg>;
}

function PinIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>;
}

function ProviderCard({ provider }) {
  const category = categories[provider.category] ?? { symbol: 'SP', color: 'teal' };
  return (
    <article className="provider-card">
      <div className="card-top">
        <span className={`avatar ${category.color}`} aria-hidden="true">{category.symbol}</span>
        <span className="category-tag">{provider.category}</span>
      </div>
      <h2>{provider.name}</h2>
      <p>{provider.description}</p>
      <div className="card-location"><PinIcon /><span>{provider.city}, UAE</span></div>
    </article>
  );
}

export default function App() {
  const [providers, setProviders] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All categories');
  const [status, setStatus] = useState('loading');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      setStatus('loading');
      try {
        const response = await fetch('/api/providers', { signal: controller.signal });
        if (!response.ok) throw new Error('Could not load providers');
        const data = await response.json();
        if (!Array.isArray(data)) throw new Error('Unexpected API response');
        setProviders(data);
        setStatus('ready');
      } catch (error) {
        if (error.name !== 'AbortError') setStatus('error');
      }
    }
    load();
    return () => controller.abort();
  }, [attempt]);

  const options = useMemo(() => [...new Set(providers.map((item) => item.category))].sort(), [providers]);
  const visible = useMemo(() => filterProviders(providers, search, category), [providers, search, category]);

  function clearFilters() {
    setSearch('');
    setCategory('All categories');
  }

  return (
    <>
      <header className="topbar">
        <div className="header-inner">
          <div className="brand"><div className="brand-mark" aria-hidden="true"><span/><span/><span/><span/></div><span>Service<span className="brand-accent">Directory</span></span></div>
          <span className="header-caption"><span className="status-dot"/> Sample directory</span>
        </div>
      </header>
      <main className="container">
        <section className="intro">
          <p className="eyebrow"><span/> LOCAL SERVICES · UAE</p>
          <h1>Find a service provider.</h1>
          <p className="subtitle">Explore sample providers by name, location, or service category.</p>
        </section>
        <section className="filters" aria-label="Search and filter providers">
          <div className="filter-field search-field">
            <label htmlFor="search">Search</label>
            <div className="input-wrap"><SearchIcon/><input id="search" type="search" placeholder="Name, service or city..." value={search} onChange={(e) => setSearch(e.target.value)} /></div>
          </div>
          <div className="filter-field category-field">
            <label htmlFor="category">Category</label>
            <select id="category" value={category} onChange={(e) => setCategory(e.target.value)}>
              <option>All categories</option>
              {options.map((option) => <option key={option}>{option}</option>)}
            </select>
          </div>
          <button className="reset-button" onClick={clearFilters} disabled={!search && category === 'All categories'}>Clear filters</button>
        </section>
        <section aria-label="Provider results" className="results">
          <div className="results-heading">
            <h2>Service providers</h2>
            <p role="status">{status === 'ready' ? `Showing ${visible.length} of ${providers.length}` : status === 'loading' ? 'Loading…' : 'Unavailable'}</p>
          </div>
          {status === 'loading' && <div className="state-panel">Loading providers…</div>}
          {status === 'error' && <div className="state-panel" role="alert"><h3>Couldn't load providers</h3><p>Check your connection and retry.</p><button className="primary" onClick={() => setAttempt((value) => value + 1)}>Retry</button></div>}
          {status === 'ready' && visible.length === 0 && <div className="state-panel"><h3>No providers match.</h3><p>Try a different search or category.</p><button className="primary" onClick={clearFilters}>Clear filters</button></div>}
          {status === 'ready' && visible.length > 0 && <div className="card-grid">{visible.map((provider) => <ProviderCard key={provider.id} provider={provider}/>)}</div>}
        </section>
        <footer>Technical assessment · All providers and descriptions are fictional sample data.</footer>
      </main>
    </>
  );
}
