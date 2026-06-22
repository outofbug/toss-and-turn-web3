# Ravi Celo Web3

Workspace dedicado a integracao Celo/Web3 do jogo Toss & Turn.

Escopo inicial: badge/conquista simples e verificavel para cumprir a entrega do
projeto, mantendo gameplay offchain.

## Contrato Atual

`TossAndTurnFirstStepsBadge` e uma badge ERC721 non-transferable para os 100
primeiros claims, 1 por endereco, sem premio, score, pagamento, saque, yield ou
efeito no gameplay.

No jogo, a conquista pode continuar aparecendo como `Primeiros Passos`.

Spec:

- `docs/primeiros-passos-contract-spec-2026-06-22.md`

## Comandos

```bash
bun install
bun hardhat build
bun hardhat test
bun run typecheck
```

Deploy de ensaio em Celo Sepolia, apenas depois de configurar `.env` local e
metadata final:

```bash
bun run deploy:sepolia
```

Deploy mainnet continua bloqueado ate aprovacao explicita de Luis/Wiu:

```bash
bun run deploy:celo
```
