import { classes } from "../constants/classes";

interface Props {
  data: Record<string, number[]>;
  potentialWin: number;
  totalPayout: number;
}

export default function PyramidMultipleCases({
  data,
  potentialWin,
  totalPayout,
}: Props) {
  const { winChances, payouts } = data;

  const { bets } = classes;

  const getText = (index: number) => {
    if (index === 0) return "of losing nothing";
    return `of win ${payouts[index].toFixed(2)}€`;
  };

  return (
    <div className={bets.pyramidFooter}>
      So, if you're right, you'll win{" "}
      {Math.round(potentialWin - totalPayout).toFixed(2)}€ less — but if you're
      wrong, you have:
      <ol>
        {winChances.map((winChance, index) => (
          <li key={`chance-${index}`}>
            <b>
              {winChance}% chance {getText(index)}
            </b>
          </li>
        ))}
      </ol>
    </div>
  );
}
