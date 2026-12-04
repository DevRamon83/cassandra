import type { BetSlipPool } from "../../typings/interfaces";
import { classes } from "../../constants/classes";
import { useState, type Dispatch, type SetStateAction } from "react";
import {
  betSplitter,
  cleanUp,
  defineStakes,
  newBetsData,
} from "../../helpers/betTip";
import { defineWinChance } from "../../helpers/betData";
import BetRecorder from "./BetRecorder";
import Pyramid from "./Pyramid";
import AgreeBtns from "../../ui/AgreeBtns";
import NoLowerRisk from "../../ui/NoLowerRisk";

interface Props {
  betSlip: BetSlipPool[];
  isOpen: string;
  setIsOpen: Dispatch<SetStateAction<string>>;
  stake: number;
  potentialWin: number;
  winChance: number;
  setBetSlipPool: Dispatch<SetStateAction<BetSlipPool[]>>;
}

export default function SmartTip({
  betSlip,
  isOpen,
  setIsOpen,
  stake,
  potentialWin,
  winChance,
  setBetSlipPool,
}: Props) {
  const [betRecorder, setBetRecorder] = useState(false);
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

  const data = { odds, payouts, stakes, winChances };
  const easyWin = defineWinChance(newBets[0]);
  const noLowerRisk = easyWin < 15;

  const { bets } = classes;
  return (
    <>
      {betRecorder && (
        <BetRecorder
          setBetRecorder={setBetRecorder}
          newBets={newBets}
          data={data}
          setBetSlipPool={setBetSlipPool}
        />
      )}

      {isOpen !== "-open" ? (
        <button className={bets.smartBtn} onClick={() => setIsOpen("-open")}>
          smart tip
        </button>
      ) : noLowerRisk ? (
        <NoLowerRisk easyWin={easyWin} />
      ) : (
        <>
          {!betRecorder && (
            <Pyramid
              winChance={winChance}
              potentialWin={potentialWin}
              newBets={newBets}
              data={data}
            />
          )}
        </>
      )}

      {isOpen === "-open" && !betRecorder && (
        <AgreeBtns
          setIsOpen={setIsOpen}
          setBetRecorder={setBetRecorder}
          noLowerRisk={noLowerRisk}
        />
      )}
    </>
  );
}
