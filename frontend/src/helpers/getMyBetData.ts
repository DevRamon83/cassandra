import type { BetSlipPool } from "../typings/interfaces";

export const getMyBetData = (betSlipPool: BetSlipPool[]) => {
  const yourBet = [];
  for (const bet of betSlipPool) {
    const outcome = bet.uuid.replace(`${bet.id}-`, "");
    const betData = {
      outcome: outcome === "NOGOAL" ? "NO_GOAL" : outcome,
      odds: Number(bet.odds),
      matchId: bet.id,
    };
    yourBet.push(betData);
  }
  console.log(yourBet);
  return yourBet;
};

export const getRisk = (winChance: number) => {
  if (!winChance) return "";
  if (winChance > 35) return "low";
  if (winChance >= 15) return "medium";
  return "high";
};
