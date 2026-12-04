import type { Dispatch, SetStateAction } from "react";
import { classes } from "../../constants/classes";
import type { BetSlipPool } from "../../typings/interfaces";

interface Props {
  betSlip: BetSlipPool[][];
  data: Record<string, number[]>;
  index: number;
  setBonus: Dispatch<SetStateAction<number>>;
  bonus: number;
}

export default function PyramidRecorder({
  betSlip,
  data,
  index,
  setBonus,
  bonus,
}: Props) {
  const { odds, payouts, stakes } = data;

  const handler = (value: string) => {
    const regex = /^[0-9]*[.,]?[0-9]*$/;
    if (regex.test(value)) {
      setBonus(Number(value));
    }
  };

  const { bets } = classes;
  return (
    <div className={bets.pyramidRecorder}>
      <div className={bets.pyramidBetContainer}>
        {betSlip[index].map((match) => (
          <div className={bets.pyramidCard} key={`${match.uuid}`}>
            <div className={bets.pyramidMatchData}>
              <div className={bets.pyramidMatch}>
                {match.homeTeam} vs {match.awayTeam}
              </div>
              <div className={bets.matchRecap}>
                {match.uuid.replace(`${match.id}-`, "")}
              </div>
            </div>
          </div>
        ))}

        <div className={bets.pyramidPill}>
          <div className={bets.pillLabel}>odds</div>
          {odds[index].toFixed(2)}
        </div>
        <div className={bets.pyramidPill}>
          <div className={bets.pillLabel}>stake</div>
          {stakes[index].toFixed(2)}
        </div>
        <div className={bets.pyramidPill}>
          <div className={bets.pillLabel}>payout</div>
          {payouts[index].toFixed(2)}
        </div>
        <div className={bets.pyramidPill}>
          <div className={bets.pillLabel}>Bonus</div>
          <input
            inputMode="decimal"
            step="1"
            min="1"
            placeholder="Stake"
            value={bonus}
            onChange={(e) => handler(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
