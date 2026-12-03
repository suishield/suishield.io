# SuiShield

Browser tools for Sui: a domain check, an address lookup, and a transaction dry-run. You paste the input. The page reads mainnet and shows the result. Signing stays in your wallet.

## Tools

- **Domain check.** Matched against the [Sui Guardians](https://github.com/suiet/guardians) list, including parent domains.
- **Address lookup.** Package, object, or wallet. Read from mainnet.
- **Transaction dry-run.** Base64 transaction bytes plus a sender. Calls `devInspectTransactionBlock`. When the sender loses a coin and a different address gains that same coin, the result flags the transfer. Gas with no recipient is left as gas.

## Stack

- Dry-run: [`devInspectTransactionBlock`](https://docs.sui.io/guides/developer/sui-101/simulating-refs)
- Blocklist: [Sui Guardians](https://github.com/suiet/guardians)
- Page: `index.html` is what [suishield.io](https://suishield.io) serves. The Next.js app repeats the same three tools.
- Runtime: browser only

## Status

Web app, in development.

## License

MIT
