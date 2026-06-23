# Ravi Celo Web3 Checkpoints

## 2026-06-22

- Workspace criado para isolar a integracao Web3/Celo do jogo Toss & Turn.
- Objetivo: entregar somente a parte Web3 necessaria para o projeto, sem
  colocar Celo no gameplay em tempo real.
- Contexto herdado do grupo principal:
  - Jogo principal publicado em `https://toss-and-turn-mvp.ravi.page/`.
  - Gameplay offchain, mobile portrait, Phaser/Vite/TypeScript/Bun.
  - Celo entra como badge/conquista/prova de entrega, nao como mecanica de jogo.
  - Wiu/Beni indicaram deploy na Celo e contrato verificado no Celoscan como
    requisito relevante para o Proof-of-Ship/Talent.
  - Proposta atual: conquista/badge `Primeiros Passos` para os 100 primeiros.
- Pendencias antes de implementar:
  - Fechar padrao de contrato e transferibilidade.
  - Confirmar mainnet vs testnet primeiro.
  - Confirmar quem paga gas e onde fica qualquer key de sponsorship/backend.
  - Confirmar metadata/arte final e host.
  - Confirmar fluxo de claim no frontend.

## 2026-06-22 - Requisitos Web3

- Requisitos consolidados em `docs/web3-requirements-2026-06-22.md`.
- Docs oficiais rechecadas em 2026-06-22:
  - Talent `Celo - Proof of Ship`.
  - Celo MiniPay overview/quickstart/code library.
  - Celo network information.
  - CeloScan/Hardhat verification docs.
- Estado atual confirmado:
  - Talent pede MiniPay compatibility, smart contract em Celo mainnet e
    submissao do projeto.
  - Celo mainnet usa chain id `42220`; Sepolia usa `11142220`.
  - MiniPay precisa de device real para teste se essa compatibilidade for
    declarada.
  - Jogo atual nao tem dependencia Web3 instalada.
  - `GameScene.endRun()` e o menu de badge sao os pontos naturais de integracao.
  - Assets candidatos da badge ja existem em
    `/Users/luis/ravi/ravi-celo-game/public/assets/wiu/badge/`.
- Recomendacao tecnica inicial:
  - Contrato `TossAndTurnFirstStepsBadge` como ERC721 non-transferable.
  - Limite total de 100 claims e 1 claim por endereco.
  - Claim publico e opt-in como caminho mais simples/seguro, desde que a copy
    nao prometa prova anticheat de partida valida.
  - Se Luis/Wiu exigirem prova de partida valida no contrato, trocar para signed
    claim/backend mint e antes fechar key custody, abuso e backend.
- Aguardando decisao de Luis/Wiu sobre:
  - ERC721 vs ERC1155/outro.
  - Transferivel vs soulbound.
  - User-paid vs sponsor/backend/admin mint.
  - Metadata/arte/host.
  - Deployer wallet, owner/admin e gas mainnet.
  - Quem submete no Talent.

## 2026-06-22 - Contrato TossAndTurnFirstStepsBadge Implementado

- Wiu respondeu `sim`; tratado como aprovacao do escopo da badge
  `Primeiros Passos` para os 100 primeiros, nao como aprovacao de deploy
  mainnet.
- Implementacao local criada:
  - `contracts/TossAndTurnFirstStepsBadge.sol`
  - `test/TossAndTurnFirstStepsBadge.ts`
  - `hardhat.config.ts`
  - `ignition/modules/TossAndTurnFirstStepsBadge.ts`
  - `ignition/parameters/first-steps-badge.example.json`
  - `.env.example`
  - `docs/primeiros-passos-contract-spec-2026-06-22.md`
- Decisoes implementadas no codigo:
  - ERC721-compatible.
  - Contract artifact: `TossAndTurnFirstStepsBadge`.
  - User-facing achievement copy can remain `Primeiros Passos`.
  - Non-transferable/soulbound no contrato.
  - Max supply `100`.
  - 1 claim por endereco.
  - `claim()` publico pelo usuario.
  - Metadata URI unica definida no constructor.
  - Sem owner/admin em v0.
  - Sem premio, score, pagamento, saque, yield, deposito ou funcao no gameplay.
- Dependencias instaladas via Bun:
  - Hardhat `3.9.0`.
  - `@nomicfoundation/hardhat-toolbox-viem` `5.0.7`.
  - OpenZeppelin Contracts `5.6.1`.
  - viem `2.53.1`.
- Verificacoes locais:
  - `bun hardhat build` passou.
  - `bun hardhat test` passou: 6 testes.
  - `bun run typecheck` passou.
- Observacao:
  - `claim()` publico evita key/backend, mas nao prova partida valida onchain.
    Se isso virar requisito, trocar para signed claim/backend mint antes de
    qualquer deploy.
  - Mainnet segue bloqueada ate decisao explicita de deployer, gas, metadata
    final, network e submissao Talent.

## 2026-06-22 - Preparacao Deploy Celo Sepolia

- Luis pediu gerar uma pkey local e fazer deploy em testnet.
- Chave de deploy gerada localmente em `.env`; a private key nao foi enviada no
  WhatsApp, docs, repo ou frontend.
- `.env` esta coberto por `.gitignore`.
- Endereco publico do deployer testnet:
  `0xbC97680bF6232bf322b0631114e7BE07b37511da`.
- Saldo conferido na Celo Sepolia (`11142220`) via Forno:
  `0 CELO`, entao deploy ainda nao pode ser assinado.
- Criado arquivo de parametros testnet:
  `ignition/parameters/first-steps-badge.celo-sepolia.json`.
- Metadata testnet usa `data:application/json;base64,...` temporario com imagem
  publica da build Web3; metadata mainnet final continua pendente.
- Proximo passo: fundar o deployer no faucet Celo Sepolia e rodar deploy usando
  esse arquivo de parametros.

## 2026-06-22 - Deploy Celo Sepolia

- Luis informou que o faucet foi claimado.
- Saldo do deployer antes do deploy: `3.3 CELO` em Celo Sepolia.
- `bun run build` passou.
- `bun run test` passou: 6 testes.
  - Primeira tentativa de rodar build/test em paralelo gerou uma corrida de cache
    do Hardhat; rerodado serialmente e passou.
- Deploy executado na Celo Sepolia (`11142220`) com Hardhat Ignition e parametros
  testnet:
  `ignition/parameters/first-steps-badge.celo-sepolia.json`.
- Contrato:
  `0x864bAeC5eAefC4E7fc6ba5189d56d5fcEFD2B7D0`.
- Transacao:
  `0x50ab93ee8144918523af3e93b8551775bdb899a7c09f99026bf0514e6c55f2aa`.
- Deployer:
  `0xbC97680bF6232bf322b0631114e7BE07b37511da`.
- Leitura onchain confirmada via Forno:
  - `name`: `Toss & Turn First Steps Badge`.
  - `symbol`: `TTFS`.
  - `MAX_SUPPLY`: `100`.
  - `totalSupply`: `0`.
  - `remainingSupply`: `100`.
  - `nextTokenId`: `1`.
  - `metadataURI`: `data:application/json;base64,...`.
- Celoscan Sepolia respondeu HTTP 200 para endereco e transacao:
  - `https://sepolia.celoscan.io/address/0x864bAeC5eAefC4E7fc6ba5189d56d5fcEFD2B7D0`
  - `https://sepolia.celoscan.io/tx/0x50ab93ee8144918523af3e93b8551775bdb899a7c09f99026bf0514e6c55f2aa`
- Verificacao de codigo no Celoscan ainda nao foi executada porque falta chave
  real de API/decisao de verificacao; para testnet, o deploy funcional esta
  pronto para claim.

## 2026-06-22 - Verificacao Testnet

- A verificacao via Hardhat `verify blockscout` foi executada com sucesso para
  o contrato testnet.
- Contrato verificado em Celo Sepolia Blockscout:
  `https://celo-sepolia.blockscout.com/address/0x864bAeC5eAefC4E7fc6ba5189d56d5fcEFD2B7D0#code`.
- Comando usado:
  `bun hardhat verify blockscout --network celoSepolia --contract contracts/TossAndTurnFirstStepsBadge.sol:TossAndTurnFirstStepsBadge 0x864bAeC5eAefC4E7fc6ba5189d56d5fcEFD2B7D0 <metadataURI>`.
- Celoscan/Etherscan V2 ainda nao foi verificado porque `.env` tem
  `CELOSCAN_API_KEY` como placeholder. Para mainnet/Proof-of-Ship, ainda precisa
  chave real e verificacao no Celoscan se esse for o requisito final.

## 2026-06-22 - Verificacao CeloScan Sepolia

- Foi recebida uma API key do CeloScan e salva somente no `.env` local; a chave
  nao foi registrada em docs, repo, frontend ou WhatsApp por este agent.
- `hardhat verify etherscan` em `celoSepolia` retornou sucesso informando que o
  contrato ja estava verificado no CeloScan Sepolia.
- Link verificado:
  `https://sepolia.celoscan.io/address/0x864bAeC5eAefC4E7fc6ba5189d56d5fcEFD2B7D0#code`.
- Comando usado:
  `bun hardhat verify etherscan --network celoSepolia --contract contracts/TossAndTurnFirstStepsBadge.sol:TossAndTurnFirstStepsBadge 0x864bAeC5eAefC4E7fc6ba5189d56d5fcEFD2B7D0 <metadataURI>`.

## 2026-06-22 - Deploy E Verificacao Celo Mainnet

- Luis aprovou explicitamente o deploy mainnet com `publica`.
- Beni enviou `1 CELO` para a deployer mainnet:
  `0xbC97680bF6232bf322b0631114e7BE07b37511da`.
- Transacao de funding:
  `https://celoscan.io/tx/0x547e4ff6536aa27fd16c47528034f6e833fc36d39fcbe9abac45a0751990b80c`.
- Saldo mainnet confirmado antes do deploy: `1 CELO`.
- Criado arquivo de parametros mainnet:
  `ignition/parameters/first-steps-badge.celo-mainnet.json`.
- Metadata mainnet usa `data:application/json;base64,...` com atributo
  `Network = Celo Mainnet` e imagem publica em Ravi Pages.
- Validacoes antes do deploy:
  - `bun run build` passou.
  - `bun run test` passou: 6 testes.
  - `bun run typecheck` passou.
- Deploy executado na Celo mainnet (`42220`) com Hardhat Ignition:
  `bun --env-file=.env hardhat ignition deploy ignition/modules/TossAndTurnFirstStepsBadge.ts --network celo --parameters ignition/parameters/first-steps-badge.celo-mainnet.json`.
- A primeira tentativa sem `.env` explicita falhou antes de assinar transacao.
- A tentativa nao interativa tambem saiu antes de assinar por prompt de
  confirmacao; o deploy final foi executado em TTY e confirmado com `y`.
- Contrato mainnet:
  `0x864bAeC5eAefC4E7fc6ba5189d56d5fcEFD2B7D0`.
- Observacao: o endereco mainnet ficou igual ao endereco Sepolia porque a mesma
  deployer publicou com o mesmo nonce em redes diferentes. A rede/explorer deve
  sempre ser conferida junto com o endereco.
- Transacao de deploy mainnet:
  `https://celoscan.io/tx/0x7e95395b40be34dbcde8ab38d5123dfe7668871152e89ab0ce91be03f07168fa`.
- Bloco mainnet do deploy: `70277229`.
- Verificacao via CeloScan mainnet executada com sucesso:
  `https://celoscan.io/address/0x864bAeC5eAefC4E7fc6ba5189d56d5fcEFD2B7D0#code`.
- Comando usado:
  `bun --env-file=.env hardhat verify etherscan --network celo --contract contracts/TossAndTurnFirstStepsBadge.sol:TossAndTurnFirstStepsBadge 0x864bAeC5eAefC4E7fc6ba5189d56d5fcEFD2B7D0 <metadataURI>`.
- Leitura onchain mainnet confirmada via Forno:
  - `name`: `Toss & Turn First Steps Badge`.
  - `symbol`: `TTFS`.
  - `MAX_SUPPLY`: `100`.
  - `totalSupply`: `0`.
  - `remainingSupply`: `100`.
  - `nextTokenId`: `1`.
  - `metadataURI`: `data:application/json;base64,...`.
- Saldo restante da deployer depois do deploy: aproximadamente `0.71044363 CELO`.
