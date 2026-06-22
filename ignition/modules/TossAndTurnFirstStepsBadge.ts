import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("TossAndTurnFirstStepsBadgeModule", (m) => {
  const metadataURI = m.getParameter(
    "metadataURI",
    "ipfs://REPLACE_WITH_FINAL_TOSS_AND_TURN_FIRST_STEPS_BADGE_METADATA",
  );

  const firstStepsBadge = m.contract("TossAndTurnFirstStepsBadge", [metadataURI]);

  return { firstStepsBadge };
});
