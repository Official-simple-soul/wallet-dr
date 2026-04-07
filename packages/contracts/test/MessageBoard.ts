import { expect } from "chai";
import { ethers } from "hardhat";

describe("MessageBoard", () => {
  it("stores initial message", async () => {
    const messageBoardFactory = await ethers.getContractFactory("MessageBoard");
    const messageBoard = await messageBoardFactory.deploy("hello");

    expect(await messageBoard.message()).to.equal("hello");
  });

  it("updates message", async () => {
    const messageBoardFactory = await ethers.getContractFactory("MessageBoard");
    const messageBoard = await messageBoardFactory.deploy("hello");

    await messageBoard.setMessage("gm web3");

    expect(await messageBoard.message()).to.equal("gm web3");
  });
});
