import { classes } from "../constants/classes";
import type { BetSlipPool } from "../typings/interfaces";
import PyramidBetSlip from "./PyramidBetSlip";

interface Props {
  betSlip: BetSlipPool[];
  data: Record<string, number[]>;
  index: number;
}

export default function PyramidRecap({ betSlip, data, index }: Props) {
  const { odds, winChances, stakes, payouts } = data;

  const { bets } = classes;
  return (
    <div className={bets.pyramidCard}>
      {betSlip.map((bet) => (
        <PyramidBetSlip key={bet.uuid} bet={bet} />
      ))}
      <div className={bets.pyramidPill}>
        <div className={bets.pillLabel}>win chance</div>
        {winChances[index].toFixed(0)}%
      </div>
      <div className={bets.pyramidPill}>
        <div className={bets.pillLabel}>odds</div> {odds[index].toFixed(2)}
      </div>
      <div className={bets.pyramidPill}>
        <div className={bets.pillLabel}>stake</div> {stakes[index].toFixed(2)}
      </div>
      <div className={bets.pyramidPill}>
        <div className={bets.pillLabel}>payout</div> {payouts[index].toFixed(2)}
        €
      </div>
    </div>
  );
}
