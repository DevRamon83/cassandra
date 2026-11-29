import { useContext, useEffect, useState } from "react";
import type { HomeData } from "../typings/interfaces";
import homeData from "../api/handlers/homeData";
import HomeChartColumn from "../ui/HomeChartColumn";
import { leagues } from "../../../shared";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context";
import { classes } from "../constants/classes";

export default function Home() {
  const navigate = useNavigate();
  const { auth } = useContext(AuthContext);
  const [retry, setRetry] = useState(0);

  const [data, setData] = useState<HomeData>({
    bets: 0,
    predictions: 0,
    betsWon: 0,
    predictionsWon: 0,
  });

  const correctPredictions = data.predictionsWon;
  const totalPredictions = data.predictions;
  const betsWon = data.betsWon;
  const totalBet = data.bets;
  useEffect(() => {
    const getLastTuesday = () => {
      const now = new Date();
      const day = now.getDay();
      const diff = (day + 5) % 7;
      const lastTuesday = new Date(now);
      lastTuesday.setDate(now.getDate() - diff);
      lastTuesday.setHours(0, 0, 0, 0);
      return lastTuesday.getTime();
    };

    const cachedRaw = localStorage.getItem("homeData");

    if (cachedRaw) {
      const { data: cachedData, timestamp } = JSON.parse(cachedRaw);

      if (timestamp >= getLastTuesday()) {
        setData(cachedData);
        return;
      }
    }

    const controller = new AbortController();

    const getData = async () => {
      const res = await homeData(controller.signal);
      if (res.aborted) return;

      if (res.error) {
        retry < 3 && setRetry((prev) => prev + 1);
      }

      setData(res.data);
      localStorage.setItem(
        "homeData",
        JSON.stringify({ data: res.data, timestamp: Date.now() }),
      );
    };

    getData();
    return () => controller.abort();
  }, [retry]);

  const leagueHandler = (league: string) => {
    navigate(`standings/?league=${league}`);
  };

  const redirect = auth ? "/dashboard" : "/auth";
  const callActionText = auth
    ? `Hi ${auth.username} — Open your dashboard`
    : "Start tracking your bets — it’s free";

  const { home } = classes;
  return (
    <>
      <h1 className={home.catchPhrase}>Bet for fun, win for kicks!</h1>

      {data.predictions && (
        <div className={home.main}>
          <HomeChartColumn
            classColumn={home.leftColumn}
            won={betsWon}
            total={totalBet}
            caller="bets"
          />

          <div className={home.centerColumn}>
            <div className={home.card}>
              <img className={home.cardImg} src="./cassandra.jpg" />
              <h4 className={home.cardTitle}>
                Cassandra: smart predictions & copy-bet
              </h4>
              <p className={home.cardText}>
                Cut through the noise with our match insights, or replicate our
                weekly system slip in a single click.
              </p>
            </div>
            <div className={home.actionsBox}>
              {leagues.map((league) => (
                <button
                  onClick={() => leagueHandler(league)}
                  key={league}
                  className={home.standingBtn}
                >
                  <img className={home.flag} src={`./${league}.svg`} />
                  <span>{league}</span>
                  <img className={home.go} src="./icons/go.svg" />
                </button>
              ))}

              <button
                onClick={() => navigate(redirect)}
                className={home.callToAction}
              >
                {callActionText}
                <img className={home.go} src="./icons/goBlack.svg" />
              </button>
            </div>
          </div>

          <HomeChartColumn
            won={correctPredictions}
            total={totalPredictions}
            caller="predictions"
            classColumn={home.rightColumn}
          />
        </div>
      )}
    </>
  );
}
