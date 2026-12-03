import { classes } from "../constants/classes";

interface Props {
  potentialWin: number;
  totalPayout: number;
  winChance: number;
}

export default function PyramidTwoBetsText({
  potentialWin,
  totalPayout,
  winChance,
}: Props) {
  const { bets } = classes;

  return (
    <div className={bets.pyramidFooter}>
      So, if you're right, you'll win{" "}
      {Math.round(potentialWin - totalPayout).toFixed(2)}€ less — but if you're
      wrong,{" "}
      <b>
        <u>you have a {winChance}% chance of losing nothing</u>
      </b>
      .
    </div>
  );
}
