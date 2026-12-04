import type { Dispatch, SetStateAction } from "react";
import { classes } from "../constants/classes";

// Maps DB signal strength ("low" | "medium" | "high") to UI trend stage icons:
const reliability = ["trend", "●", "◆", "▲"];
const convert = ["trend", "low", "medium", "high"];
interface Props {
  setReliability: Dispatch<SetStateAction<string>>;
}

export default function Reliability({ setReliability }: Props) {
  return (
    <>
      {reliability.map((value, index) => (
        <button
          className={`${classes.predictions.reliability}-${convert[index]}`}
          key={value}
          onClick={() => setReliability(convert[index])}
        >
          {value}
        </button>
      ))}
    </>
  );
}
