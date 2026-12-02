import {
  useContext,
  useEffect,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import { getCurrentSeason, getNextRound, leagues } from "../../../shared";
import { LeaguesContext } from "../context";
import read from "../api/handlers/read";
import { getPositions } from "../helpers/getLeagueData";
import type { ErrorResponse } from "../typings/apiInterfaces";

const populateLeaguesCache = async (
  leaguesInCache: string[],
  setCache: Dispatch<SetStateAction<Record<string, any>>>,
  signal: AbortSignal,
): Promise<ErrorResponse> => {
  const season = getCurrentSeason();
  let error = false;
  let aborted = false;

  const missingLeagues = leagues.filter(
    (league) => !leaguesInCache.includes(league),
  );

  await Promise.all(
    missingLeagues.map(async (league) => {
      const res = await read({ league, season }, signal);

      if (res.aborted) {
        aborted = true;
        return;
      }

      if (res.error) {
        error = true;
        return;
      }

      const positions = getPositions(res.standings);
      const nextRound = getNextRound(res.standings);

      setCache((prev) => ({
        ...prev,
        [league]: {
          positions,
          standings: res.standings,
          rounds: res.rounds,
          nextRound,
        },
      }));
    }),
  );

  return { error, aborted };
};

export const useRetrieveAllLeague = () => {
  const [retry, setRetry] = useState(0);
  const { cache, setCache } = useContext(LeaguesContext);

  const leaguesInCache: string[] = Object.keys(cache);

  useEffect(() => {
    const controller = new AbortController();
    const data = async () => {
      const res = await populateLeaguesCache(
        leaguesInCache,
        setCache,
        controller.signal,
      );

      if (res.error && !res.aborted) {
        retry < 3 && setRetry((prev) => prev + 1);
      }
    };

    if (leagues.length !== leaguesInCache.length) {
      data();
    }

    return () => controller.abort();
  }, [retry]);
};
