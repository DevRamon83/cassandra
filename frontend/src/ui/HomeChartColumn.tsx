import { OUTCOME_COLORS } from "../../../shared";
import { classes } from "../constants/classes";
import { getPercentage } from "../helpers/atomics";
import DonutChart from "./DonutChart";
import RenderFallback from "./RenderFallback";

interface Props {
  won: number;
  total: number;
  caller: string;
  classColumn: string;
  isServerAwake: boolean;
}

const secondCard = {
  bets: {
    img: "./stats.jpg",
    chartTitle: "cassandra's bets",
    title: "Multi-League Statistics",
    text: "Explore trends across the top 5 European football leagues.",
  },
  predictions: {
    img: "./smm.jpg",
    chartTitle: "predictions accuracy",
    title: "Smart Money Management",
    text: "Set a sustainable weekly budget and enforce strict per-match stake limits.",
  },
};

export default function HomeChartColumn({
  won,
  total,
  caller,
  classColumn,
  isServerAwake,
}: Props) {
  const card = caller === "bets" ? secondCard.bets : secondCard.predictions;
  const { home } = classes;
  return (
    <div className={classColumn}>
      <div className={home.chart}>
        <h4 className={home.chartTitle}>{card.chartTitle}</h4>
        {total > 0 && (
          <div className={home.chartContainer}>
            <DonutChart
              winPercentage={getPercentage(won, total)}
              secondColor={OUTCOME_COLORS.won}
              firstColor={OUTCOME_COLORS.lost}
              centerText={`${won}/${total}`}
              chartClass={home.chartClass}
            />
          </div>
        )}
        {!isServerAwake && <RenderFallback fallbackClass={home.pseudoChart} />}
      </div>

      <div className={home.card}>
        <img className={home.cardImg} src={card.img} />
        <h4 className={home.cardTitle}>{card.title}</h4>
        <p className={home.cardText}>{card.text}</p>
      </div>
    </div>
  );
}
