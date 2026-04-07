import { ethers } from "hardhat";

async function main(): Promise<void> {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying with account:", deployer.address);

  const messageBoardFactory = await ethers.getContractFactory("MessageBoard");
  const messageBoard = await messageBoardFactory.deploy("Welcome to Wallet DR");

  await messageBoard.waitForDeployment();

  const deployedAddress = await messageBoard.getAddress();
  console.log("MessageBoard deployed to:", deployedAddress);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
