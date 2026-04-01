const hre = require("hardhat");

async function main() {
  const [owner, user] = await hre.ethers.getSigners();

  const wallet = await hre.ethers.deployContract("SimpleWallet");
  await wallet.waitForDeployment();
  const walletAddress = await wallet.getAddress();

  console.log("SimpleWallet:", walletAddress);
  console.log("Owner:", owner.address);
  console.log("User:", user.address);

  const depositAmount = hre.ethers.parseEther("0.2");
  const withdrawAmount = hre.ethers.parseEther("0.1");

  await wallet.connect(user).deposit({ value: depositAmount });
  console.log("Deposited:", hre.ethers.formatEther(depositAmount), "ETH");

  const balanceAfterDeposit = await wallet.getBalance();
  console.log(
    "Balance after deposit:",
    hre.ethers.formatEther(balanceAfterDeposit),
    "ETH"
  );

  await wallet.connect(owner).withdraw(withdrawAmount);
  console.log("Withdrawn:", hre.ethers.formatEther(withdrawAmount), "ETH");

  const balanceAfterWithdraw = await wallet.getBalance();
  console.log(
    "Balance after withdraw:",
    hre.ethers.formatEther(balanceAfterWithdraw),
    "ETH"
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
