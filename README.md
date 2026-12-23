# SpeedRunEthereum: Challenges 0 to 5

Individual solutions to the challenges at [speedrunethereum.com](https://speedrunethereum.com/), built with Scaffold-ETH 2 and Hardhat.

| # | Challenge | Main contracts | Frontend | Etherscan (Sepolia) |
|---|---|---|---|---|
| 0 | [Tokenization](challenge-tokenization) | `YourCollectible.sol` | Not deployed yet | [YourCollectible](https://sepolia.etherscan.io/address/0xe1f5dcbf60cabe1f485164eb84637f4ac97732ad) |
| 1 | [Crowdfunding](challenge-crowdfunding) | `CrowdFund.sol` | Not deployed yet | [CrowdFund](https://sepolia.etherscan.io/address/0x6369e7822a90346c134ff79d2b194aadb81009c2) |
| 2 | [Token Vendor](challenge-token-vendor) | `YourToken.sol`, `Vendor.sol` | Not deployed yet | Not deployed yet |
| 3 | [Dice Game](challenge-dice-game) | `RiggedRoll.sol` | Not deployed yet | Not deployed yet |
| 4 | [Build a DEX](challenge-dex) | `DEX.sol` | Not deployed yet | Not deployed yet |
| 5 | [Oracles](challenge-oracles) | `WhitelistOracle.sol`, `StakingOracle.sol`, `OptimisticOracle.sol` | Not deployed yet | [OptimisticOracle](https://sepolia.etherscan.io/address/0xe08f7d9a5357a32c07c040b3e3dceb7d30bcd011) |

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
