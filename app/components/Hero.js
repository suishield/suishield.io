export default function Hero() {
  return (
    <section className="hero">
      <h1>See what a transaction does before you sign it</h1>
      <p>
        Paste a domain, an address, or transaction bytes. The page checks the
        Sui Guardians list, reads the object from mainnet, or dry-runs the
        transaction.
      </p>
      <div className="badge">
        <span className="dot" />
        In development
      </div>
    </section>
  )
}
