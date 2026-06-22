# Toss & Turn First Steps Badge Contract Spec - 2026-06-22

## Scope

`TossAndTurnFirstStepsBadge` is the minimal Celo contract for Toss & Turn / The
Garden Proof-of-Ship work.

It is a participation badge for the first 100 claimants. In the game UI, this
can still be called `Primeiros Passos`. It is not a gameplay system, prize
system, score oracle, payment rail, or financial product.

## Implementation References

- Celo MiniPay overview/quickstart/code library checked on 2026-06-22.
- Celo network information checked on 2026-06-22.
- CeloScan and Celo Hardhat verification docs checked on 2026-06-22.
- Hardhat 3 docs/tooling checked through Context7 and installed templates.
- OpenZeppelin Contracts 5.x docs checked through Context7.
- Installed versions:
  - Hardhat `3.9.0`.
  - `@nomicfoundation/hardhat-toolbox-viem` `5.0.7`.
  - OpenZeppelin Contracts `5.6.1`.
  - viem `2.53.1`.

## Decisions Implemented In Code

- Standard: ERC721-compatible.
- Contract name: `TossAndTurnFirstStepsBadge`.
- Token name: `Toss & Turn First Steps Badge`.
- Symbol: `TTFS`.
- Transferability: non-transferable/soulbound at contract level.
- Supply cap: 100 total badges.
- Per-wallet cap: 1 badge per address.
- Claim path: public `claim()` by the connected wallet.
- Metadata: one immutable metadata URI set in the constructor.
- Admin: none in v0.
- Payments: none.
- Gameplay utility: none.

## Contract Behavior

- `claim()` mints the next sequential token id to `msg.sender`.
- Token ids start at `1`.
- `claim()` reverts with `AlreadyClaimed()` if the sender already claimed.
- `claim()` reverts with `MaxSupplyReached()` after 100 badges are minted.
- `approve()` and `setApprovalForAll()` always revert with `Soulbound()`.
- ERC721 transfers revert with `Soulbound()` after mint.
- `tokenURI(tokenId)` returns the immutable metadata URI for any existing token.
- Constructor reverts with `EmptyMetadataURI()` if metadata URI is empty.

## Security Notes

- There is no private key in the contract, frontend, or repo.
- There is no owner/admin key in v0 because metadata is immutable.
- Public claim avoids backend signer custody.
- Public claim does not prove that the address played a valid match. The
  frontend may show the claim only after a result, but the contract remains
  directly claimable by any address until supply is exhausted.
- If Luis/Wiu require an enforceable played-match proof, this design must be
  replaced with signed claim or backend/admin mint before deploy.

## Deployment Inputs

Constructor:

```text
TossAndTurnFirstStepsBadge(string metadataURI)
```

Required before Sepolia/mainnet deploy:

- final metadata URI;
- deployer wallet;
- deployer wallet gas funding;
- CeloScan/Etherscan API key for verification;
- explicit network approval.

## Commands

Local build:

```bash
bun hardhat build
```

Local tests:

```bash
bun hardhat test
```

Typecheck:

```bash
bun run typecheck
```

Sepolia rehearsal deploy:

```bash
bun hardhat ignition deploy ignition/modules/TossAndTurnFirstStepsBadge.ts --network celoSepolia --parameters ignition/parameters/first-steps-badge.example.json
```

Mainnet deploy, only after explicit approval:

```bash
bun hardhat ignition deploy ignition/modules/TossAndTurnFirstStepsBadge.ts --network celo --parameters ignition/parameters/first-steps-badge.example.json
```

Verification can be run with Ignition `--verify` during deploy, or separately
with the deployed address and constructor arg:

```bash
bun hardhat verify --network celo <CONTRACT_ADDRESS> <METADATA_URI>
```

## Submission Evidence To Preserve

- deployed network and chain id;
- deployer address;
- contract address;
- deployment transaction hash;
- metadata URI;
- compiler version and optimizer profile;
- CeloScan verified URL;
- commands used.
