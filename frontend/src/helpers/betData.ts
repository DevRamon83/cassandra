import type { SingleBet } from "../../../shared";
import { classes } from "../constants/classes";
import type { BetSlipPool } from "../typings/interfaces";

export const defineBetStatus = (betStatus: boolean | null) => {
  if (betStatus === null) return classes.bets.pending;
  if (betStatus) return classes.bets.won;
  return classes.bets.lost;
};

export const definePayout = (bet: SingleBet) => {
  const odds: number[] = bet.items.map((bet) => Number(bet.odds));
  const totalOdds = odds.reduce((acc, odd) => acc * odd, 1);
  const payout = totalOdds * bet.stake + bet.bonus;
  return payout.toFixed(2);
};

export const defineWinChance = (betSlipPool: BetSlipPool[]) => {
  const betsComplete = betSlipPool.filter(
    (bet) => bet.odds !== "" && bet.odds !== "0",
  );
  const odds = betsComplete.reduce(
    (acc, bet) => (1 / Number(bet.odds)) * 0.95 * acc,
    1,
  );

  return Math.round(odds * 100);
};
