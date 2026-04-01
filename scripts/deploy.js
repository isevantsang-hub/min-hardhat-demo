const hre = require("hardhat");

async function main() {
  const wallet = await hre.ethers.deployContract("SimpleWallet");
  await wallet.waitForDeployment();

  console.log("SimpleWallet deployed to:", await wallet.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
