import type { BetSlipPool } from "../../typings/interfaces";
import { classes } from "../../constants/classes";
import { type Dispatch, type SetStateAction } from "react";
import PyramidRecap from "../../ui/PyramidRecap";
import PyramidTwoBetsText from "../../ui/PyramidTwoBetsText";
import PyramidMultipleCases from "../../ui/PyramidMultipleCases";
import {
  betSplitter,
  cleanUp,
  defineStakes,
  newBetsData,
} from "../../helpers/betTip";
import { defineWinChance } from "../../helpers/betData";

interface Props {
  betSlip: BetSlipPool[];
  isOpen: string;
  setIsOpen: Dispatch<SetStateAction<string>>;
  stake: number;
  potentialWin: number;
  winChance: number;
}

export default function SmartTip({
  betSlip,
  isOpen,
  setIsOpen,
  stake,
  potentialWin,
  winChance,
}: Props) {
  const length = betSlip.length;
  const howManyBets = length <= 6 ? 2 : 3;
  const step = Math.ceil(length / howManyBets);

  const newBets = betSplitter(betSlip, howManyBets, step);

  // Drops the penultimate bet slip when it only differs by 1 match from the final one
  cleanUp(newBets);

  const { basicStake, availableStake } = defineStakes(stake, newBets);

  const totalMatches = newBets
    .map((bet) => bet.length)
    .reduce((acc, matches) => acc + matches);

  const availableMatches = totalMatches - newBets[0].length;

  const minimumStake = availableStake / availableMatches;

  const { stakes, payouts, odds, winChances } = newBetsData(
    newBets,
    basicStake,
    minimumStake,
    stake,
  );

  for (let i = stakes.length - 1; i >= 0; i--) {
    if (stakes[i] < 1) {
      stakes.splice(i, 1);
      payouts.splice(i, 1);
      odds.splice(i, 1);
      winChances.splice(i, 1);
      newBets.splice(i, 1);
    }
  }

  const totalPayout = payouts.reduce((payout, acc) => payout + acc, 0);
  const data = { odds, payouts, stakes, winChances };
  const easyWin = defineWinChance(newBets[0]);
  const noWay = easyWin < 15;

  const { bets } = classes;
  return (
    <>
      {isOpen !== "-open" ? (
        <button className={bets.smartBtn} onClick={() => setIsOpen("-open")}>
          smart tip
        </button>
      ) : noWay ? (
        <div className={bets.pyramidHeader}>
          Dude, there's no math trick that can lower the risk on this one — even
          your safest picks are long shots ({easyWin}% win chance). If you want
          to play it for the thrill, keep the stake tiny and enjoy the ride!
        </div>
      ) : (
        <>
          <div className={bets.pyramidHeader}>
            You only have a {winChance}% chance of winning this bet. If that
            happens{" "}
            <b>
              — <u>and that's a huge if, dude</u> —
            </b>{" "}
            you'd win {potentialWin.toFixed(2)}€. Our smart tip is to split your
            bet slip into {newBets.length}. If you accept, here's how it plays
            out:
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
      )}
      {isOpen === "-open" && (
        <div className={bets.smartTipAgree}>
          <button className={bets.accept}>accept</button>
          <button className={bets.decline} onClick={() => setIsOpen("-close")}>
            close
          </button>
        </div>
      )}
    </>
  );
}
