import { artifacts, deployScript } from "../rocketh/deploy.js";

export default deployScript(
  async env => {
    const { deployer } = env.namedAccounts;
    const diceGame = env.get("DiceGame");

    const riggedRoll = await env.deploy("RiggedRoll", {
      account: deployer,
      artifact: artifacts.RiggedRoll,
      args: [diceGame.address],
    });

    // Hand ownership to the wallet used in the UI so it can call withdraw().
    // Set FRONTEND_ADDRESS in packages/hardhat/.env; the deployer stays owner when unset.
    const frontendAddress = process.env.FRONTEND_ADDRESS;
    if (frontendAddress) {
      await env.execute(riggedRoll, {
        functionName: "transferOwnership",
        args: [frontendAddress as `0x${string}`],
        account: deployer,
      });
    }
  },
  { tags: ["RiggedRoll"] },
);
