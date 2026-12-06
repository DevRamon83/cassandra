import type { Dispatch, SetStateAction } from "react";
import { classes } from "../constants/classes";

// Maps DB signal strength ("low" | "medium" | "high") to UI trend stage icons:
// const reliability = ["signal", "●", "◆", "▲"];
const reliability = ["signal", "low", "medium", "high"];
interface Props {
  setReliability: Dispatch<SetStateAction<string>>;
}

export default function Reliability({ setReliability }: Props) {
  return (
    <>
      {reliability.map((value, index) => (
        <button
          className={`${classes.predictions.reliability}-${reliability[index]}`}
          key={value}
          onClick={() => setReliability(reliability[index])}
        >
          {reliability[index] === "signal" ? (
            "signal"
          ) : (
            <img src={`/icons/${reliability[index]}.svg`} />
          )}
        </button>
      ))}
    </>
  );
}
