import { definePrediction } from "match-oracle-core";
import type { PredictionData } from "../../shared";
import type { TeamsMap } from "../typings/atomics";

export const getPredictions = (map: TeamsMap, matches: string[]) => {
  const keys = [...map.keys()];
  const ids = new Set();

  const predictionArray: PredictionData[] = [];
  const date = Date.now();

  for (const key of keys) {
    const teamData = map.get(key);
    const match = Object.values(teamData!.roundToPredict).find(
      (m) => m.home_team_name === key || m.away_team_name === key,
    );

    if (!match) return null;
    if (matches.includes(match.id)) continue;
    if (ids.has(match.id)) continue;
    ids.add(match.id);

    const predictionObj: PredictionData = {
      match_id: match.id,
      prediction: null,
      prediction_result: null,
      prediction_accuracy: null,
      settled_at: date,
    };
    const homeTeam = match.home_team_name;
    const awayTeam = match.away_team_name;
    const homeData = map.get(homeTeam)!;
    const awayData = map.get(awayTeam)!;
    const predictions = definePrediction(homeData, awayData);
    if (predictions) {
      predictionObj.prediction = predictions.prediction;
      predictionObj.prediction_accuracy = predictions.accuracy;
    }

    predictionArray.push(predictionObj);
  }

  return predictionArray;
};
