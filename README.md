# Toss & Turn Web3

Smart contract workspace for the Celo integration of **Toss & Turn**, a mobile
arcade game also referred to as **The Garden**.

The Web3 scope is intentionally small: a public, verifiable achievement badge
for early players. Gameplay stays offchain and does not depend on network
transactions.

## Current Scope

The first contract is `TossAndTurnFirstStepsBadge`, an ERC721-compatible badge
for the first 100 claims.

- Non-transferable badge.
- One claim per wallet.
- Maximum supply of 100.
- Public `claim()` function.
- Static metadata URI set at deploy time.
- No owner/admin role in v0.
- No reward, prize, yield, deposit, payout, score oracle or gameplay effect.

The user-facing achievement can still be presented as **Primeiros Passos**.

## Status

### Celo Sepolia

- Contract:
  `0x864bAeC5eAefC4E7fc6ba5189d56d5fcEFD2B7D0`
- Transaction:
  `0x50ab93ee8144918523af3e93b8551775bdb899a7c09f99026bf0514e6c55f2aa`
- CeloScan:
  https://sepolia.celoscan.io/address/0x864bAeC5eAefC4E7fc6ba5189d56d5fcEFD2B7D0#code
- Blockscout:
  https://celo-sepolia.blockscout.com/address/0x864bAeC5eAefC4E7fc6ba5189d56d5fcEFD2B7D0#code

### Celo Mainnet

Mainnet deployment is pending explicit approval, final metadata/art, and a
funded deployer wallet. Do not reuse the Sepolia address for mainnet submission;
mainnet requires a separate deploy and verification on `celoscan.io`.

## Game Integration

The Web3 game build is separate from the MVP game build:

- Web3 build:
  https://toss-and-turn-web3.ravi.page/
- Current MVP build:
  https://toss-and-turn-mvp.ravi.page/

The claim flow is opt-in and should appear after valid gameplay context. No
private key is used in the frontend, and no blockchain transaction is required
inside the real-time gameplay loop.

## Development

Install dependencies:

```bash
bun install
```

Build:

```bash
bun run build
```

Run tests:

```bash
bun run test
```

Typecheck:

```bash
bun run typecheck
```

## Deployment

Deployment uses Hardhat Ignition and local environment variables.

Required local `.env` values:

```bash
CELO_DEPLOYER_PRIVATE_KEY=0x...
CELOSCAN_API_KEY=...
```

Never commit `.env`, private keys, mnemonics or API keys.

Deploy to Celo Sepolia:

```bash
bun run deploy:sepolia
```

Deploy to Celo mainnet only after replacing parameters with final metadata and
after explicit approval:

```bash
bun run deploy:celo
```

Verify with Hardhat:

```bash
bun hardhat verify etherscan --network celoSepolia \
  --contract contracts/TossAndTurnFirstStepsBadge.sol:TossAndTurnFirstStepsBadge \
  <contract-address> \
  <metadata-uri>
```

For mainnet, use `--network celo` and verify the resulting mainnet address.

## Security Rules

- Keep all private keys and API keys out of the repo, frontend, WhatsApp and
  public docs.
- Keep gameplay offchain.
- Do not add token rewards, prizes, yield, deposits, withdrawals or paid lives
  to this delivery.
- Do not add backend sponsorship without a key custody and abuse-limit design.
- Do not publish mainnet until metadata, deployer, gas funding and submission
  requirements are confirmed.

## Documentation

- Requirements:
  `docs/web3-requirements-2026-06-22.md`
- Contract spec:
  `docs/primeiros-passos-contract-spec-2026-06-22.md`
- Operational checkpoints:
  `docs/checkpoints.md`
