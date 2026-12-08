import { leagues } from "../../../shared";
import type { Match } from "../../../shared";
import type { PredictionDB, PredictionUI } from "../typings/interfaces";

export const getPredictionsData = (
  leaguesContext: Record<string, any>,
  predictions: PredictionDB[],
) => {
  const cacheMap = new Map<string, Match>();
  const predictionContext: PredictionUI[] = [];

  for (const league of leagues) {
    const rounds = leaguesContext[league].rounds;
    const weekIds = Object.keys(rounds);

    weekIds.forEach((id: string) => {
      const gameWeek = rounds[id];
      const matchKeys = Object.keys(gameWeek);

      matchKeys.forEach((matchId: string) => {
        cacheMap.set(matchId, gameWeek[matchId]);
      });
    });
  }

  for (const prediction of predictions) {
    const match = cacheMap.get(prediction.match_id);
    if (!match) continue;

    const matchData = {
      match: `${match.home_team_name} vs ${match.away_team_name}`,
      league: match.league,
      gameWeek: match.game_week,
      date: match.match_date,
    };
    predictionContext.push({ ...prediction, ...matchData });
  }
  return predictionContext;
};

export const getAvailableToExclude = (cache: Record<string, any>) => {
  let error;
  let availableToExclude: Record<string, Match[]> = {};
  const dates: Record<string, string> = {};

  for (const league of leagues) {
    if (!cache[league]) {
      availableToExclude = {};
      error = `${league} is missing in cache`;
      break;
    }
    const nextRound = cache[league].nextRound;
    const matches = cache[league].rounds[nextRound];
    const matchesData: Match[] = Object.values(matches);
    const days = [
      ...new Set(matchesData.map((m) => new Date(m.match_date).getDate())),
    ].sort((a, b) => a - b);

    const formattedDays = days.join("-");
    dates[league] = formattedDays;
    const array: Match[] = [];
    matchesData.forEach((match) => {
      array.push(match);
    });
    availableToExclude[league] = array;
  }

  return { availableToExclude, error, dates };
};
