import { useContext } from "react";
import useUpdateContext from "../hooks/useUpdateContext.tsx";
import LeagueStandings from "../ui/LeagueStandings.tsx";
import Matches from "./Matches.tsx";
import RefreshCache from "./admin/RefreshCache.tsx";
import type { LeagueProps } from "../../../shared/index.ts";
import Predictions from "./admin/Predictions.tsx";
import { AuthContext, LeaguesContext } from "../context/index.ts";
import UpdatePredictions from "./admin/UpdatePredictions.tsx";
import { classes } from "../constants/classes.ts";
import Spinner from "../ui/Spinner.tsx";
import { usePing } from "../hooks/UsePing.tsx";
import RenderFallback from "../ui/RenderFallback.tsx";

export default function League({ league, season }: LeagueProps) {
  const { cache, setCache } = useContext(LeaguesContext);
  const { auth } = useContext(AuthContext);
  const isServerAwake = usePing();

  useUpdateContext(league, season, cache, setCache, isServerAwake);
  const myLeague = cache[league] || null;

  const positions = myLeague?.positions || [];
  const isAdmin = auth?.username === "admin";
  const isReady = Boolean(myLeague);
  const isPreSeason =
    isReady && Object.keys(myLeague?.rounds ?? {}).length === 0;

  return (
    <>
      {isAdmin && (
        <div className={classes.dashboard.adminContainer}>
          <RefreshCache league={league} season={season} />
          <Predictions />
          <UpdatePredictions />
        </div>
      )}

      {!isReady && isServerAwake && <Spinner />}
      {!isServerAwake && (
        <RenderFallback fallbackClass={classes.auth.pseudoAuth} />
      )}

      {isPreSeason && (
        <div className={classes.newSeason}>
          <h1>New Season is coming</h1> <img src="/dragon.svg" />
        </div>
      )}

      {isReady && !isPreSeason && (
        <>
          <Matches myLeague={myLeague} league={league} />
          <LeagueStandings positions={positions} myLeague={myLeague} />
        </>
      )}
    </>
  );
}
