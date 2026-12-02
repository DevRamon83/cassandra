import {
  useContext,
  useEffect,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import { leagues } from "../../../shared";
import getPredictions from "../api/handlers/getPredictions";
import { getPredictionsData } from "../helpers/getPredictionsData";
import { AuthContext, LeaguesContext, PredictionContext } from "../context";
import { useNavigate } from "react-router-dom";

export const useRetrievePredictions = (
  setReady: Dispatch<SetStateAction<string>>,
) => {
  const [retry, setRetry] = useState(0);
  const navigate = useNavigate();
  const { setPredictions } = useContext(PredictionContext);
  const { setAuth } = useContext(AuthContext);
  const { cache } = useContext(LeaguesContext);

  const leaguesInCache: string[] = Object.keys(cache);

  useEffect(() => {
    if (leagues.length !== leaguesInCache.length) return;
    const controller = new AbortController();

    const predictions = async () => {
      const res = await getPredictions(controller.signal);

      if (res.aborted) return;

      if (res.error && retry < 3) return setRetry((prev) => prev + 1);

      if (res.error) {
        setAuth(null);
        navigate("/");
        return;
      }

      const context = getPredictionsData(cache, res.data);
      setPredictions(context);
      setReady("ready");
    };

    predictions();
    return () => controller.abort();
  }, [leaguesInCache, retry]);
};
