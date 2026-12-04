import {
  useContext,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import { classes } from "../../constants/classes";
import type { BetSlipPool } from "../../typings/interfaces";
import PyramidRecorder from "./PyramidRecorder";
import { getMyBetData } from "../../helpers/getMyBetData";
import { validateBet } from "../../../../shared";
import newBet from "../../api/handlers/newBet";
import { AuthContext, BetsContext } from "../../context";

interface Props {
  setBetRecorder: Dispatch<SetStateAction<boolean>>;
  newBets: BetSlipPool[][];
  data: Record<string, number[]>;
  setBetSlipPool: Dispatch<SetStateAction<BetSlipPool[]>>;
}

export default function BetRecorder({
  setBetRecorder,
  newBets,
  data,
  setBetSlipPool,
}: Props) {
  const { bets } = classes;
  const [currentBet, setCurrentBet] = useState(0);
  const [agreeBtn, setAgreeBtn] = useState("Start");
  const [ready, setReady] = useState(false);
  const [bonus, setBonus] = useState(0);
  const { userBets, setUserBets } = useContext(BetsContext);
  const { auth, setAuth } = useContext(AuthContext);

  const { stakes } = data;

  const fetchBetSlip = async () => {
    if (agreeBtn !== "Save" && agreeBtn !== "Retry") return;
    setAgreeBtn("Wait");

    const yourBet = getMyBetData(newBets[currentBet]);
    const betData = { bonus, stake: stakes[currentBet], bet: yourBet };

    const isValidBet = validateBet(betData);

    // UI constraints prevent invalid inputs in normal usage;
    // silent bailout is intentional for tampered client states
    if (isValidBet.error) return;

    const res = await newBet(betData);

    if (res.error) return setAgreeBtn("Retry");

    if (userBets) setUserBets(null);

    if (currentBet === newBets.length - 1) {
      setAgreeBtn("Complete");
    } else {
      setAgreeBtn("Next");
    }
    const budget = auth?.current_budget! - data.stakes[currentBet];
    setAuth((prev) => ({ ...prev!, current_budget: budget }));
  };

  const agreeHandler = () => {
    if (!ready) {
      setReady(true);
      setAgreeBtn("Save");
      return;
    }

    if (agreeBtn === "Next" && currentBet < newBets.length - 1) {
      setAgreeBtn("Save");
      setBonus(0);
      setCurrentBet((prev) => prev + 1);
      return;
    }

    if (agreeBtn === "Complete") {
      setBetRecorder(false);
      setBetSlipPool([]);
      return;
    }
    fetchBetSlip();
  };
  return (
    <>
      <div className={bets.betRecorder}>
        {ready ? (
          <PyramidRecorder
            betSlip={newBets}
            data={data}
            index={currentBet}
            bonus={bonus}
            setBonus={setBonus}
          />
        ) : (
          <>
            <p>
              We built these bet slips simply by sorting your picks from lowest
              to highest odds — <b>statistically, that’s the smartest play</b>.
              Still, if your gut is screaming at you to mix things up
              differently, go for it manually — after all, as you know:
            </p>
            <blockquote className={bets.quoteCard}>
              <p>“Football is a funny old game”</p>
              <cite>— Jimmy Greaves</cite>
            </blockquote>
            <p>
              Otherwise, if you're cool with our math, start saving your bet
              slips and...
              <br />
              Bro, just don't get mad at us if you lose 😂
            </p>
          </>
        )}
      </div>
      <div className={bets.btnsRecord}>
        <button className={bets.decline} onClick={() => setBetRecorder(false)}>
          Close
        </button>
        <button className={bets.accept} onClick={agreeHandler}>
          {agreeBtn}{" "}
          {agreeBtn === "Save" && `${currentBet + 1}/${newBets.length}`}
        </button>
      </div>
    </>
  );
}
