import type { Dispatch, SetStateAction } from "react";
import { classes } from "../constants/classes";

interface Props {
  setBetRecorder: Dispatch<SetStateAction<boolean>>;
  setIsOpen: Dispatch<SetStateAction<string>>;
  noLowerRisk: boolean;
}

export default function AgreeBtns({
  setBetRecorder,
  setIsOpen,
  noLowerRisk,
}: Props) {
  const { bets } = classes;

  return (
    <div className={noLowerRisk ? bets.noWayBtnContainer : bets.smartTipAgree}>
      {!noLowerRisk && (
        <button className={bets.accept} onClick={() => setBetRecorder(true)}>
          accept
        </button>
      )}
      <button className={bets.decline} onClick={() => setIsOpen("-close")}>
        close
      </button>
    </div>
  );
}
