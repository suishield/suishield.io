export default function Features() {
  return (
    <section className="mid">
      <h2>What it catches</h2>
      <div className="cards">
        <div className="card">
          <div className="card-icon">
            <svg viewBox="0 0 24 24"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="10"/></svg>
          </div>
          <h3>Domain check</h3>
          <p>Paste a URL. It is matched against the Sui Guardians list, including parent domains.</p>
        </div>
        <div className="card">
          <div className="card-icon">
            <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
          <h3>Address lookup</h3>
          <p>Package, object, or wallet. Read from mainnet, including the type and balances.</p>
        </div>
        <div className="card">
          <div className="card-icon">
            <svg viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          </div>
          <h3>Dry-run</h3>
          <p>Paste transaction bytes. Balance changes are listed. A coin that leaves the sender for another address is flagged.</p>
        </div>
      </div>
    </section>
  )
}
