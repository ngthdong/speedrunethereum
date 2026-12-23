# SpeedRunEthereum: Challenges 0 to 5

Individual solutions to the challenges at [speedrunethereum.com](https://speedrunethereum.com/), built with Scaffold-ETH 2 and Hardhat.

| # | Challenge | Main contracts | Frontend | Etherscan (Sepolia) |
|---|---|---|---|---|
| 0 | [Tokenization](challenge-tokenization) | `YourCollectible.sol` | [Live site](https://ngthdong.github.io/speedrunethereum/challenge-tokenization/) | [YourCollectible](https://sepolia.etherscan.io/address/0xe1f5dcbf60cabe1f485164eb84637f4ac97732ad) |
| 1 | [Crowdfunding](challenge-crowdfunding) | `CrowdFund.sol` | [Live site](https://ngthdong.github.io/speedrunethereum/challenge-crowdfunding/) | [CrowdFund](https://sepolia.etherscan.io/address/0x6369e7822a90346c134ff79d2b194aadb81009c2) |
| 2 | [Token Vendor](challenge-token-vendor) | `YourToken.sol`, `Vendor.sol` | [Live site](https://ngthdong.github.io/speedrunethereum/challenge-token-vendor/) | [Vendor](https://sepolia.etherscan.io/address/0xbe0c0AE2041A082f91242b85F65F17076da27944) |
| 3 | [Dice Game](challenge-dice-game) | `RiggedRoll.sol` | [Live site](https://ngthdong.github.io/speedrunethereum/challenge-dice-game/) | [RiggedRoll](https://sepolia.etherscan.io/address/0x3450fD68554489a6ec6356e2759dbAD8C72E05A5) |
| 4 | [Build a DEX](challenge-dex) | `DEX.sol` | [Live site](https://ngthdong.github.io/speedrunethereum/challenge-dex/) | [DEX](https://sepolia.etherscan.io/address/0x1e7196677D184d148C2C3a601547174eCd03dB43) |
| 5 | [Oracles](challenge-oracles) | `WhitelistOracle.sol`, `StakingOracle.sol`, `OptimisticOracle.sol` | [Live site](https://ngthdong.github.io/speedrunethereum/challenge-oracles/) | [OptimisticOracle](https://sepolia.etherscan.io/address/0xe08f7d9a5357a32c07c040b3e3dceb7d30bcd011) |

## Running a challenge

Requires Node >= 22.13 and Yarn. Each challenge is a standalone project:

```sh
cd challenge-<name>
yarn install
yarn test       # run the test suite

yarn chain      # terminal 1: local blockchain
yarn deploy     # terminal 2: deploy the contracts
yarn start      # terminal 3: http://localhost:3000
```

For challenges 2, 3 and 4, set `FRONTEND_ADDRESS=0x...` in `packages/hardhat/.env` before deploying to Sepolia. That wallet then receives the tokens or contract ownership it needs in the UI.

## Publishing the frontends

The live sites are static exports hosted on GitHub Pages (branch `gh-pages`). Build one with `scripts/build-pages.sh challenge-<name>`.
