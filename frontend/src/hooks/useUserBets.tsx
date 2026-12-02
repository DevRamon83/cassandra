import {
  useContext,
  useEffect,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import { BetsContext } from "../context";
import allBets from "../api/handlers/allBets";

export const useUserBets = (setReady: Dispatch<SetStateAction<string>>) => {
  const { userBets, setUserBets } = useContext(BetsContext);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    if (userBets !== null) return setReady("ready");
    const controller = new AbortController();

    const fetchBets = async () => {
      const res = await allBets(controller.signal);
      if (res.aborted) return;

      if (res.error && retry < 3) return setRetry((prev) => prev + 1);

      if (res.error) return setReady("error");

      setUserBets(res.data);
      setReady("ready");
    };

    fetchBets();

    return () => controller.abort();
  }, [retry, userBets]);
};
