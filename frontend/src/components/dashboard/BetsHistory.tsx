import { useContext, useMemo, useState } from "react";
import { useUserBets } from "../../hooks/useUserBets";
import { BetsContext } from "../../context";
import Spinner from "../../ui/Spinner";
import { classes } from "../../constants/classes";
import { defineBetStatus } from "../../helpers/betData";
import BetItems from "../../ui/BetItems";
import BetData from "../../ui/BetData";
import SelectOnChange from "../../ui/SelectOnChange";
import { betFilter, type SingleBet } from "../../../../shared";

interface Props {
  systemBets: SingleBet[];
}

export default function BetsHistory({ systemBets }: Props) {
  const [ready, setReady] = useState("wait");
  const [filter, setFilter] = useState("all");
  const [owner, setOwner] = useState("mySelf");
  useUserBets(setReady);
  const { userBets } = useContext(BetsContext);

  const filteredBets = useMemo(() => {
    if (!userBets) return [];

    const currentBets = owner === "mySelf" ? userBets : systemBets;

    return currentBets.filter((bet: SingleBet) => {
      if (filter === "all") return true;
      if (filter === "pending") return bet.won === null;
      if (filter === "won") return bet.won === true;
      if (filter === "lost") return bet.won === false;
      return true;
    });
  }, [userBets, filter]);

  const { bets } = classes;
  const ownerFilter = { mySelf: "My bets", cassandra: "Cassandra's bets" };

  return (
    <div className={bets.historyContainer}>
      {ready === "wait" && <Spinner />}
      {ready === "error" && <div>Temporary connection issue.</div>}

      {ready === "ready" && (
        <>
          {userBets && userBets.length > 0 ? (
            <>
              <div className={bets.filter}>
                <h2>Filter your bets</h2>
                <SelectOnChange
                  value={filter}
                  setter={setFilter}
                  data={betFilter}
                />
                <SelectOnChange
                  value={owner}
                  setter={setOwner}
                  data={ownerFilter}
                />
              </div>
              <div className={bets.cards}>
                {filteredBets.map((bet) => (
                  <div
                    className={`${bets.historyCard} ${defineBetStatus(bet.won)}`}
                    key={bet.betId}
                  >
                    <BetItems bet={bet} />
                    <BetData bet={bet} />
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div>Track your first bet</div>
          )}
        </>
      )}
    </div>
  );
}
