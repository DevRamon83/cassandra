import {
  useContext,
  useMemo,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import { classes } from "../../constants/classes";
import type { BetSlipPool } from "../../typings/interfaces";
import Odds from "../../ui/Odds";
import newBet from "../../api/handlers/newBet";
import { errors, validateBet, type SingleBet } from "../../../../shared";
import { AuthContext, BetsContext } from "../../context";
import BetRecap from "../../ui/BetRecap";
import { getMyBetData } from "../../helpers/getMyBetData";
import { useInitializeBetSlips } from "../../hooks/useInitializeBetSlips";
import SmartTip from "./SmartTip";
import { defineWinChance } from "../../helpers/betData";

interface Props {
  betSlipPool: BetSlipPool[];
  oddHandler: (uuid: string, value: string) => void;
  removeHandler: (uuid: string) => void;
  weeks: number;
  setBetSlipPool: Dispatch<SetStateAction<BetSlipPool[]>>;
  cassandraBet: SingleBet[];
  setCopyBet: Dispatch<SetStateAction<boolean>>;
}

export default function BetSlip({
  betSlipPool,
  oddHandler,
  removeHandler,
  setBetSlipPool,
  weeks,
  cassandraBet,
  setCopyBet,
}: Props) {
  const { bets } = classes;
  const { auth, setAuth } = useContext(AuthContext);
  const { userBets, setUserBets } = useContext(BetsContext);
  const [tipOpen, setTipOpen] = useState("");
  const [copyBtn, setCopyBtn] = useState("Copy Cassandra's bet");

  const budget = auth?.current_budget ?? 0;
  const maxStake = budget ? Math.round(budget / weeks) : 0;
  const odds: number[] = betSlipPool.map((bet) => Number(bet.odds));

  const { states, setters, handlerReset } = useInitializeBetSlips(
    setBetSlipPool,
    odds,
    maxStake,
  );

  const { stake, bonus, error, sendBtn } = states;
  const { setStake, setBonus, setSendBtn } = setters;
  const totalOdds = odds.reduce((acc, odd) => acc * odd, 1);
  const potentialWin = totalOdds * Number(stake) + Number(bonus);

  const winChance = useMemo(() => {
    return defineWinChance(betSlipPool);
  }, [betSlipPool]);

  const sendHandler = async () => {
    if (sendBtn !== "send" || error) return;
    setSendBtn("wait");

    const yourBet = getMyBetData(betSlipPool);
    const data = { bonus: Number(bonus), stake: Number(stake), bet: yourBet };

    const isValidBet = validateBet(data);
    if (isValidBet.error) return handlerReset("send", errors.checkAgain, false);

    const res = await newBet(data);
    if (res.error) return handlerReset("send", errors.invalidStandard, false);

    if (userBets) setUserBets(null);
    handlerReset("send", "", true);
    const budget = auth?.current_budget! - data.stake;
    setAuth((prev) => ({ ...prev!, current_budget: budget }));
  };

  const copyBet = () => {
    setCopyBet(true);
    const data: BetSlipPool[] = [];
    const bet = cassandraBet[0];
    if (!bet) return setCopyBtn("No bets from Cassandra yet");

    bet.items.forEach((item) => {
      const [homeTeam, awayTeam] = item.match.split(" vs ");
      const obj: BetSlipPool = {
        uuid: `${item.matchId}-${item.outcome}`,
        odds: item.odds.toFixed(2),
        id: item.matchId,
        homeTeam,
        awayTeam,
      };
      data.push(obj);
    });

    setStake(bet.stake.toString());
    setBonus(bet.bonus.toString());
    setBetSlipPool(data);
  };

  const getRisk = () => {
    if (winChance > 35) return "low";
    if (winChance >= 15) return "medium";
    return "high";
  };

  const betSlipExist = betSlipPool.length > 0;

  const tipClass =
    bets.info + `${tipOpen === "-open" ? "-getATip" : `-${getRisk()}`}`;

  return (
    <div className={bets.betSlip}>
      {!betSlipExist && (
        <button className={bets.copyBtn} onClick={copyBet}>
          {copyBtn}
        </button>
      )}

      {error === "" && betSlipExist && (
        <div className={tipClass}>
          {tipOpen !== "-open" && <span>Risk of loss: {getRisk()}</span>}
          {stake && winChance < 15 && (
            <SmartTip
              betSlip={betSlipPool}
              isOpen={tipOpen}
              setIsOpen={setTipOpen}
              stake={Number(stake)}
              potentialWin={potentialWin}
              winChance={winChance}
              setBetSlipPool={setBetSlipPool}
            />
          )}
        </div>
      )}

      {betSlipPool.map((match) => (
        <div
          key={`${match.uuid}`}
          className={tipOpen === "-open" ? bets.hide : bets.row}
        >
          <div className={bets.rowElement}>
            {match.homeTeam} vs {match.awayTeam}:{" "}
            {match.uuid.replace(`${match.id}-`, "")}
          </div>
          <Odds
            value={match.odds}
            oddHandler={oddHandler}
            removeHandler={removeHandler}
            uuid={match.uuid}
          />
        </div>
      ))}

      {tipOpen !== "-open" && betSlipExist && (
        <>
          <BetRecap
            totalOdds={totalOdds}
            stake={stake}
            setStake={setStake}
            bonus={bonus}
            setBonus={setBonus}
            potentialWin={potentialWin}
            error={error}
          />

          <button className={bets.sendBtn} onClick={sendHandler}>
            {sendBtn}
          </button>
          {error && (
            <div className={bets.error}>
              <img src="/error.svg" />
              {error}
            </div>
          )}
        </>
      )}
    </div>
  );
}
