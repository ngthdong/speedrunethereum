# SpeedRunEthereum: Challenges 0 to 5

Individual solutions to the challenges at [speedrunethereum.com](https://speedrunethereum.com/), built with Scaffold-ETH 2 and Hardhat.

| # | Challenge | Main contracts | Frontend | Etherscan (Sepolia) |
|---|---|---|---|---|
| 0 | [Tokenization](challenge-tokenization) | `YourCollectible.sol` | Not deployed yet | Not deployed yet |
| 1 | [Crowdfunding](challenge-crowdfunding) | `CrowdFund.sol` | Not deployed yet | Not deployed yet |
| 2 | [Token Vendor](challenge-token-vendor) | `YourToken.sol`, `Vendor.sol` | Not deployed yet | Not deployed yet |
| 3 | [Dice Game](challenge-dice-game) | `RiggedRoll.sol` | Not deployed yet | Not deployed yet |
| 4 | [Build a DEX](challenge-dex) | `DEX.sol` | Not deployed yet | Not deployed yet |
| 5 | [Oracles](challenge-oracles) | `WhitelistOracle.sol`, `StakingOracle.sol`, `OptimisticOracle.sol` | Not deployed yet | Not deployed yet |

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
