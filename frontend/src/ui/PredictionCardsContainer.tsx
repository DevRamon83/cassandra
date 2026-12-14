import type { RefObject } from "react";
import { classes } from "../constants/classes";
import { getMatchDate } from "../helpers/getLeagueData";
import type { PredictionUI } from "../typings/interfaces";
import PredictionRow from "./PredictionRow";
import DonutChart from "./DonutChart";
import { getPercentage } from "../helpers/atomics";
import { OUTCOME_COLORS as colors } from "../../../shared";

interface Props {
  predictions: PredictionUI[];
  refContainer: RefObject<HTMLDivElement | null>;
}

export default function PredictionCardsContainer({
  predictions,
  refContainer,
}: Props) {
  const { rounds } = classes;

  const defineClass = (prediction: PredictionUI) => {
    const outcome = prediction.prediction_result ? "won" : "lost";
    return prediction.prediction_result === null
      ? classes.predictions.card
      : `${classes.predictions.card} ${classes.predictions.card}-${outcome}`;
  };

  const closed = predictions.filter(
    (array) => array.prediction_result !== null,
  );
  const show = closed.length !== 0;
  const won = closed.filter((array) => array.prediction_result);
  const winRate = getPercentage(won.length, closed.length);
  const centerText = `${won.length}/${closed.length}`;

  const firstColor: string = colors.lost;
  const secondColor: string = colors.won;

  return (
    <div ref={refContainer} className={rounds.predictions}>
      {show && (
        <DonutChart
          winPercentage={Math.round(winRate)}
          firstColor={firstColor}
          secondColor={secondColor}
          centerText={centerText}
          chartClass={"chart__predictions"}
        />
      )}
      {predictions.length === 0 && <h2>No predictions available!</h2>}
      {predictions.map((prediction) => (
        <div className={defineClass(prediction)} key={prediction.id}>
          <h4>{prediction.match}</h4>
          <h5>{getMatchDate(prediction.date).matchDate}</h5>
          <PredictionRow
            accuracy={prediction.prediction_accuracy}
            prediction={prediction.prediction}
            league={prediction.league}
          />
        </div>
      ))}
    </div>
  );
}
