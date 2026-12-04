import { classes } from "../../constants/classes";
import type { BetSlipPool } from "../../typings/interfaces";
import PyramidMultipleCases from "../../ui/PyramidMultipleCases";
import PyramidRecap from "../../ui/PyramidRecap";
import PyramidTwoBetsText from "../../ui/PyramidTwoBetsText";

interface Props {
  data: Record<string, number[]>;
  newBets: BetSlipPool[][];
  potentialWin: number;
  winChance: number;
}

export default function Pyramid({
  winChance,
  potentialWin,
  newBets,
  data,
}: Props) {
  const { bets } = classes;
  const { winChances, payouts } = data;
  const totalPayout = payouts.reduce((payout, acc) => payout + acc, 0);

  return (
    <>
      <div className={bets.pyramidHeader}>
        You only have a <b>{winChance}% chance of winning</b> this bet. If that
        happens{" "}
        <b>
          — <u>and that's a huge if, dude</u> —
        </b>{" "}
        you'd win {potentialWin.toFixed(2)}€. Our smart tip is to split your bet
        slip into {newBets.length}. If you accept, here's how it plays out:
      </div>
      {newBets.map((betSlip, index) => (
        <PyramidRecap
          key={`bet_${index}`}
          betSlip={betSlip}
          index={index}
          data={data}
        />
      ))}

      {newBets.length > 2 ? (
        <PyramidMultipleCases
          data={data}
          totalPayout={totalPayout}
          potentialWin={potentialWin}
        />
      ) : (
        <PyramidTwoBetsText
          totalPayout={totalPayout}
          potentialWin={potentialWin}
          winChance={winChances[0]}
        />
      )}
    </>
  );
}
