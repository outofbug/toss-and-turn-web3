import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { network } from "hardhat";
import { getAddress } from "viem";
import { privateKeyToAccount } from "viem/accounts";

const metadataURI = "ipfs://example/toss-and-turn-first-steps-badge.json";
const oneEth = 10n ** 18n;

describe("TossAndTurnFirstStepsBadge", async function () {
  const { viem, networkHelpers } = await network.create();
  const wallets = await viem.getWalletClients();
  const alice = wallets[1]!;
  const bob = wallets[2]!;

  async function deployBadge() {
    return await viem.deployContract("TossAndTurnFirstStepsBadge", [metadataURI]);
  }

  it("sets the immutable badge metadata and supply constants", async function () {
    const badge = await deployBadge();

    assert.equal(await badge.read.name(), "Toss & Turn First Steps Badge");
    assert.equal(await badge.read.symbol(), "TTFS");
    assert.equal(await badge.read.MAX_SUPPLY(), 100n);
    assert.equal(await badge.read.totalSupply(), 0n);
    assert.equal(await badge.read.remainingSupply(), 100n);
    assert.equal(await badge.read.metadataURI(), metadataURI);
    assert.equal(await badge.read.nextTokenId(), 1n);
  });

  it("mints one badge to the caller", async function () {
    const badge = await deployBadge();

    await viem.assertions.emitWithArgs(
      badge.write.claim({ account: alice.account }),
      badge,
      "Claimed",
      [alice.account.address, 1n],
    );

    assert.equal(getAddress(await badge.read.ownerOf([1n])), getAddress(alice.account.address));
    assert.equal(await badge.read.balanceOf([alice.account.address]), 1n);
    assert.equal(await badge.read.hasClaimed([alice.account.address]), true);
    assert.equal(await badge.read.totalSupply(), 1n);
    assert.equal(await badge.read.remainingSupply(), 99n);
    assert.equal(await badge.read.tokenURI([1n]), metadataURI);
    assert.equal(await badge.read.nextTokenId(), 2n);
  });

  it("rejects duplicate claims from the same address", async function () {
    const badge = await deployBadge();

    await badge.write.claim({ account: alice.account });

    await viem.assertions.revertWithCustomError(
      badge.write.claim({ account: alice.account }),
      badge,
      "AlreadyClaimed",
    );
  });

  it("assigns sequential token ids to different claimants", async function () {
    const badge = await deployBadge();

    await badge.write.claim({ account: alice.account });
    await badge.write.claim({ account: bob.account });

    assert.equal(getAddress(await badge.read.ownerOf([1n])), getAddress(alice.account.address));
    assert.equal(getAddress(await badge.read.ownerOf([2n])), getAddress(bob.account.address));
    assert.equal(await badge.read.totalSupply(), 2n);
    assert.equal(await badge.read.remainingSupply(), 98n);
  });

  it("blocks transfers and approvals", async function () {
    const badge = await deployBadge();

    await badge.write.claim({ account: alice.account });

    await viem.assertions.revertWithCustomError(
      badge.write.transferFrom([alice.account.address, bob.account.address, 1n], {
        account: alice.account,
      }),
      badge,
      "Soulbound",
    );

    await viem.assertions.revertWithCustomError(
      badge.write.approve([bob.account.address, 1n], { account: alice.account }),
      badge,
      "Soulbound",
    );

    await viem.assertions.revertWithCustomError(
      badge.write.setApprovalForAll([bob.account.address, true], { account: alice.account }),
      badge,
      "Soulbound",
    );
  });

  it("caps claims at one hundred total badges", async function () {
    const badge = await deployBadge();

    for (let i = 1; i <= 100; i += 1) {
      const account = privateKeyToAccount(`0x${i.toString(16).padStart(64, "0")}`);

      await networkHelpers.setBalance(account.address, oneEth);
      await networkHelpers.impersonateAccount(account.address);

      const wallet = await viem.getWalletClient(account.address);
      await badge.write.claim({ account: wallet.account });
    }

    assert.equal(await badge.read.totalSupply(), 100n);
    assert.equal(await badge.read.remainingSupply(), 0n);
    assert.equal(await badge.read.nextTokenId(), 101n);

    const extraAccount = privateKeyToAccount(`0x${"101".padStart(64, "0")}`);
    await networkHelpers.setBalance(extraAccount.address, oneEth);
    await networkHelpers.impersonateAccount(extraAccount.address);
    const extraWallet = await viem.getWalletClient(extraAccount.address);

    await viem.assertions.revertWithCustomError(
      badge.write.claim({ account: extraWallet.account }),
      badge,
      "MaxSupplyReached",
    );
  });
});
