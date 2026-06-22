# Web3/Celo Requirements - 2026-06-22

## Objetivo

Entregar a menor integracao Web3 defensavel para Toss & Turn / The Garden:
uma conquista `Primeiros Passos` em Celo, sem colocar rede, carteira,
contrato, score ou dinheiro no loop de gameplay.

## Fontes Verificadas Em 2026-06-22

- Talent `Celo - Proof of Ship`:
  `https://talent.app/~/earn/celo-proof-of-ship`
- Celo MiniPay overview:
  `https://docs.celo.org/build-on-celo/build-on-minipay/overview`
- Celo MiniPay quickstart:
  `https://docs.celo.org/build-on-celo/build-on-minipay/quickstart`
- Celo MiniPay code library:
  `https://docs.celo.org/build-on-celo/build-on-minipay/code-library`
- Celo network information:
  `https://docs.celo.org/build-on-celo/network-overview`
- CeloScan verification:
  `https://docs.celo.org/tooling/contract-verification/celoscan`
- Hardhat verification on Celo:
  `https://docs.celo.org/tooling/contract-verification/hardhat`

Current live requirements observed:

- Talent asks for MiniPay compatibility, Celo mainnet smart contract deploy, and
  project submission.
- The Talent page currently shows the campaign window as `Jun 1-22`, reward
  pool `$5,000`, and `50 Winners`.
- Celo mainnet chain id is `42220`; Celo Sepolia chain id is `11142220`.
- MiniPay supports Celo and Celo Sepolia, injects a wallet provider, and must be
  tested on a real Android or iOS device if MiniPay compatibility is claimed.
- CeloScan verification requires matching source, compiler/version/license, and
  constructor arguments.

## Product Invariants

- Gameplay remains fully offchain.
- Starting, playing, finishing, retrying, and viewing the result must not require
  wallet, Celo, MiniPay, Firebase, or any network call.
- Web3 is opt-in and appears only after or around a valid user flow.
- No prize pool, yield, deposit, withdrawal, paid lives, score entitlement, or
  financial promise.
- User-facing copy should say `conquista`, `badge`, or `participacao`; avoid
  resale, floor price, speculation, and heavy NFT language.
- No private key, mnemonic, issuer key, deployer key, API token, or sponsorship
  key may enter frontend, repo, WhatsApp, public docs, or Ravi Pages.

## Recommended V0 Scope

- Contract: `TossAndTurnFirstStepsBadge`, representing the `Primeiros Passos`
  achievement badge.
- Supply: max 100 total claims.
- Per wallet: max 1 claim per address.
- Gameplay effect: none.
- Chain flow:
  1. local/unit tests;
  2. Celo Sepolia rehearsal;
  3. Celo mainnet only after explicit Luis/Wiu approval;
  4. CeloScan verification;
  5. frontend config points to verified address.
- Frontend: MiniPay-compatible account detection plus an opt-in claim surface.
- Submission package: live game URL, mainnet contract address, verified CeloScan
  URL, short project summary, MiniPay compatibility note.

## Contract Requirements

Recommended default:

- Standard: ERC721-compatible badge, non-transferable at contract level.
- Transfer behavior: block transfers except mint/burn if burn is included.
- Contract name: `TossAndTurnFirstStepsBadge`.
- Token name: `Toss & Turn First Steps Badge`.
- Symbol: `TTFS`.
- Max supply: `100`.
- Mint limit: one token per address.
- Claim path: public `claim()` by the connected wallet.
- Metadata: stable token URI or base URI decided before deploy.
- Admin/owner: required only if the chosen implementation needs metadata update,
  pause, or admin mint. Owner address must be confirmed before deploy.
- Events: emit a normal transfer/mint event and, if useful, a dedicated
  `Claimed(address indexed account, uint256 indexed tokenId)` event.

Important tradeoff:

- Public `claim()` is safest operationally because it needs no backend key, but
  it does not prove that the wallet played a valid match. The frontend can show
  the button only after a result, but the contract remains claimable directly.
- If the badge must prove a valid match, use a signed claim or backend mint.
  That adds signer key custody, API abuse limits, rate limiting, monitoring, and
  backend deployment requirements.

Out of scope for this contract:

- Onchain score or physics.
- Prize eligibility.
- Payments, deposits, withdrawals, stablecoin balance, cashback, or yield.
- Pay-to-win mechanics.
- Upgradeable proxy unless explicitly required.

## Metadata And Art Requirements

Existing candidate badge assets in the game repo:

- `/Users/luis/ravi/ravi-celo-game/public/assets/wiu/badge/bagde-100-nft.webp`
- `/Users/luis/ravi/ravi-celo-game/public/assets/wiu/badge/bagde-100-miniatura-carteira.webp`
- `/Users/luis/ravi/ravi-celo-game/public/assets/wiu/badge/bagde-100-tela-de-resgate.webp`

Required decision before deploy:

- Final badge art approved or not.
- Metadata host: IPFS, Arweave, Ravi Pages, repo static asset, or another stable
  host.
- Exact metadata JSON fields and image URL.
- Whether metadata should be immutable at deploy or owner-updatable before final
  freeze.

## Frontend Integration Requirements

Current app facts:

- Game repo: `/Users/luis/ravi/ravi-celo-game`.
- Stack: Phaser 4.1.0, Vite, TypeScript, Bun.
- No Web3 dependency is currently installed.
- Natural integration point: `GameScene.endRun()` sets `runState = "result"`.
- Existing badge UI/assets already appear in `GameScene` and
  `public/assets/wiu/badge`.
- Current `connected` mode is mock/local state, not a real wallet connection.

Recommended frontend shape:

- Add a small TypeScript Web3 module, not React-specific UI.
- Use `window.ethereum` / EIP-1193 detection.
- Detect MiniPay via `window.ethereum?.isMiniPay`.
- In MiniPay, do not show a duplicate generic connect-wallet prompt.
- Use `viem` v2 if contract read/write helpers are needed.
- Keep all contract addresses and chain ids in public env config only:
  `VITE_CELO_BADGE_ADDRESS`, `VITE_CELO_CHAIN_ID`, etc.
- Never include deployer/admin/private keys in Vite env vars.
- Claim UI appears only after a result screen or from the badge menu.
- Claim states required:
  - unavailable/no wallet;
  - connect/identify account;
  - wrong network;
  - eligible;
  - already claimed;
  - sold out;
  - pending transaction;
  - success with tx hash;
  - user rejected;
  - failed/retry.
- The game must still load and play with no wallet installed.

## Deploy And Verification Requirements

- Use a dedicated contract workspace separate from the frontend app.
- Use Bun for package management if dependencies are added.
- Keep `.env` files local and ignored.
- Required secrets stay local only:
  - deployer private key;
  - CeloScan/Etherscan API key if using automated verification;
  - any future signer/sponsor key.
- Test locally before any network deploy.
- Rehearse on Celo Sepolia first.
- Mainnet requires explicit approval of:
  - contract shape;
  - transferability;
  - claim/payment path;
  - deployer wallet;
  - mainnet gas funding;
  - owner/admin address;
  - metadata host/art;
  - Talent submission owner.
- Save deployment artifacts, compiler version, optimizer settings, constructor
  args, contract address, tx hash, and verification URL.

## Decisions Needed From Luis/Wiu

1. Approve `Primeiros Passos` as the contract scope.
2. Choose ERC721 non-transferable vs ERC1155 vs other.
3. Decide whether transferability is blocked at contract level.
4. Choose public self-claim vs signed claim/backend mint vs admin/batch mint.
5. Decide who pays gas: user, team, or sponsored flow.
6. Confirm metadata host and final badge art.
7. Confirm whether claim must prove a valid match or only be shown after one in
   the UI.
8. Confirm test sequence: Sepolia first, then mainnet.
9. Confirm deployer wallet and owner/admin address.
10. Confirm who funds mainnet gas.
11. Confirm MiniPay test device availability.
12. Confirm who owns/submits the Talent project and which account/profile.

## Acceptance Checklist

- Contract compiles and tests pass.
- Contract enforces max 100 total claims.
- Contract enforces max 1 claim per address.
- Contract has no prize, payment, yield, score, deposit, withdrawal, or gameplay
  control path.
- Sepolia rehearsal deploy works.
- Mainnet deploy address is on chain id `42220`.
- Source is verified on CeloScan.
- Frontend loads without wallet.
- Gameplay start/play/end/retry works without network.
- MiniPay/account detection works without duplicate connect UI.
- Claim flow handles success, rejection, wrong network, already claimed, and sold
  out states.
- Frontend bundle contains no private keys or secrets.
- `docs/checkpoints.md` records decisions, commands, addresses, tx hashes, and
  verification URLs.
- Talent submission package has live URL, verified CeloScan URL, contract
  address, and project summary.
