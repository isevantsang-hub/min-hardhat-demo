const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("SimpleWallet", function () {
  async function deployFixture() {
    const [owner, user] = await ethers.getSigners();
    const wallet = await ethers.deployContract("SimpleWallet");
    await wallet.waitForDeployment();
    return { wallet, owner, user };
  }

  it("sets deployer as owner", async function () {
    const { wallet, owner } = await deployFixture();
    expect(await wallet.owner()).to.equal(owner.address);
  });

  it("accepts ETH by deposit()", async function () {
    const { wallet, user } = await deployFixture();
    const oneEth = ethers.parseEther("1");

    await expect(wallet.connect(user).deposit({ value: oneEth }))
      .to.emit(wallet, "Deposited")
      .withArgs(user.address, oneEth);

    expect(await wallet.getBalance()).to.equal(oneEth);
  });

  it("accepts ETH via direct transfer", async function () {
    const { wallet, user } = await deployFixture();
    const halfEth = ethers.parseEther("0.5");

    await expect(
      user.sendTransaction({ to: await wallet.getAddress(), value: halfEth })
    )
      .to.emit(wallet, "Deposited")
      .withArgs(user.address, halfEth);

    expect(await wallet.getBalance()).to.equal(halfEth);
  });

  it("only owner can withdraw", async function () {
    const { wallet, user } = await deployFixture();
    await wallet.deposit({ value: ethers.parseEther("1") });

    await expect(wallet.connect(user).withdraw(ethers.parseEther("0.1"))).to.be
      .revertedWith("Not owner");
  });

  it("owner can withdraw", async function () {
    const { wallet, owner } = await deployFixture();
    const initialDeposit = ethers.parseEther("1");
    const withdrawAmount = ethers.parseEther("0.4");

    await wallet.deposit({ value: initialDeposit });
    await expect(wallet.withdraw(withdrawAmount))
      .to.emit(wallet, "Withdrawn")
      .withArgs(owner.address, withdrawAmount);

    expect(await wallet.getBalance()).to.equal(initialDeposit - withdrawAmount);
  });
});
