export default function HowItWorks() {
  return (
    <section className="bottom">
      <div className="flow">
        <h2>How it works</h2>
        <div className="flow-step">
          <div className="flow-num">1</div>
          <div>
            <h4>Paste the input</h4>
            <p>A domain, a Sui address, or base64 transaction bytes plus the sender.</p>
          </div>
        </div>
        <div className="flow-step">
          <div className="flow-num">2</div>
          <div>
            <h4>The page reads mainnet</h4>
            <p>Domains hit the Sui Guardians list. Addresses are loaded from the network. Transactions go through devInspectTransactionBlock.</p>
          </div>
        </div>
        <div className="flow-step">
          <div className="flow-num">3</div>
          <div>
            <h4>Read the result</h4>
            <p>A blocklist hit, the object, or the balance changes. A coin moving from the sender to another address is marked.</p>
          </div>
        </div>
        <div className="flow-step">
          <div className="flow-num">4</div>
          <div>
            <h4>Sign in your wallet</h4>
            <p>This page does not submit the transaction.</p>
          </div>
        </div>
      </div>

      <div className="built-on">
        <div className="built-item">
          <div className="lbl">Simulation</div>
          <div className="val">
            <a href="https://docs.sui.io/guides/developer/sui-101/simulating-refs" target="_blank" rel="noreferrer">devInspectTransactionBlock</a>
          </div>
        </div>
        <div className="built-item">
          <div className="lbl">Phishing data</div>
          <div className="val">
            <a href="https://github.com/suiet/guardians" target="_blank" rel="noreferrer">Sui Guardians</a>
          </div>
        </div>
        <div className="built-item">
          <div className="lbl">Sender</div>
          <div className="val">Address the dry-run is inspected as</div>
        </div>
        <div className="built-item">
          <div className="lbl">Backend</div>
          <div className="val">None — client-side only</div>
        </div>
      </div>
    </section>
  )
}
