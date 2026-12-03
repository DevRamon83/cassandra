import { classes } from "../constants/classes";
import type { BetSlipPool } from "../typings/interfaces";

interface Props {
  bet: BetSlipPool;
}

export default function PyramidBetSlip({ bet }: Props) {
  const { bets } = classes;
  return (
    <>
      <div className={bets.pyramidMatchData}>
        <div className={bets.pyramidMatch}>
          {bet.homeTeam} vs {bet.awayTeam}:
        </div>
        <div className={bets.matchRecap}>
          {bet.uuid.replace(`${bet.id}-`, "")} - {bet.odds}
        </div>
      </div>
    </>
  );
}
