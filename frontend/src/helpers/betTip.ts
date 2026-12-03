import type { BetSlipPool } from "../typings/interfaces";
import { defineWinChance } from "./betData";

export const cleanUp = (newBets: BetSlipPool[][]) => {
  if (
    newBets.length > 2 &&
    newBets[newBets.length - 1].length - newBets[newBets.length - 2].length ===
      1
  ) {
    newBets.splice(newBets.length - 2, 1);
  }
};

export const betSplitter = (
  betSlip: BetSlipPool[],
  bets: number,
  step: number,
) => {
  const sortedBets = [...betSlip].sort(
    (a, b) => Number(a.odds) - Number(b.odds),
  );
  const newBets: BetSlipPool[][] = [];
  let index = 0;

  for (let i = 0; i < bets; i++) {
    const prev = i === 0 ? null : i - 1;
    const acc = index + step;
    const bet = sortedBets.slice(index, acc);
    if (prev !== null) {
      newBets.push([...newBets[prev], ...bet]);
    } else {
      newBets.push([...bet]);
    }

    index = acc;
  }

  return newBets;
};

export const getTotalOdds = (betSlip: BetSlipPool[]) => {
  return betSlip
    .map((match) => match.odds)
    .reduce((acc, odd) => acc * Number(odd), 1);
};

export const defineStakes = (stake: number, newBets: BetSlipPool[][]) => {
  const oddsZero = getTotalOdds(newBets[0]);

  const basicStake = Math.ceil(stake / oddsZero);
  const rawAvailableStake = stake - basicStake;
  const bonusStake = Math.floor((rawAvailableStake / 100) * 50);
  const availableStake =
    newBets.length === 2 ? rawAvailableStake : rawAvailableStake - bonusStake;

  return { basicStake, availableStake };
};

export const newBetsData = (
  newBets: BetSlipPool[][],
  basicStake: number,
  minimumStake: number,
  stake: number,
) => {
  const stakes: number[] = [];
  const payouts: number[] = [];
  const odds: number[] = [];
  const winChances: number[] = [];

  for (let i = 0; i < newBets.length; i++) {
    const betOdds = getTotalOdds(newBets[i]);
    odds.push(betOdds);
    const betStake =
      i === 0 ? basicStake : Math.floor(minimumStake * newBets[i].length);

    const newWinChance = defineWinChance(newBets[i]);
    winChances.push(newWinChance);

    if (newBets.length === 2 || i < newBets.length - 1) {
      stakes.push(betStake);
      const payout = betOdds * betStake;
      payouts.push(payout);
      continue;
    }

    const totalStake = stake - stakes.reduce((stake, acc) => stake + acc, 0);
    stakes.push(totalStake);
    payouts.push(betOdds * totalStake);
  }

  return { stakes, payouts, odds, winChances };
};
