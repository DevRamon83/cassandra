import {
  useContext,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import { leagues } from "../../../../shared";
import { LeaguesContext } from "../../context";
import { getAvailableToExclude } from "../../helpers/getPredictionsData";
import { classes } from "../../constants/classes";

interface Props {
  setOpen: Dispatch<SetStateAction<boolean>>;
  sendData: (leagues: string[], matches: string[]) => void;
  response: string;
}

export default function ReleasePredictions({
  setOpen,
  sendData,
  response,
}: Props) {
  const [excludeOpen, setExcludeOpen] = useState(false);
  const [excludedMatch, setExcludedMatch] = useState<string[]>([]);
  const [includedLeagues, setIncludedLeagues] = useState<string[]>([]);
  const { cache } = useContext(LeaguesContext);
  const { system } = classes;

  const sendHandler = () => {
    const validMatchIds = includedLeagues.flatMap(
      (league) => availableToExclude[league]?.map((m) => m.id) || [],
    );

    const cleanExcluded = excludedMatch.filter((id) =>
      validMatchIds.includes(id),
    );

    sendData(includedLeagues, cleanExcluded);
  };

  const leagueArray = [...leagues, "all"];
  const { availableToExclude, error, dates } = getAvailableToExclude(cache);

  type Setter = (value: string[]) => void;

  const toggleHandler = (id: string, setter: Setter, state: string[]) => {
    if (id === "all") return setter([...leagues]);
    const cloned = [...state];

    const index = cloned.indexOf(id);
    if (index === -1) {
      setter([...cloned, id]);
    } else {
      cloned.splice(index, 1);
      setter(cloned);
    }
  };

  const classHandler = (id: string, state: string[]) => {
    if (state.includes(id)) return system.excluded;
    return system.included;
  };

  const matchesToDisplay = includedLeagues.flatMap(
    (league) => availableToExclude[league] || [],
  );

  const showSendBtn = !error && includedLeagues.length > 0;
  const exclude = includedLeagues.length > 0 && excludeOpen;
  const btnText = response === "predictions" ? "send" : response;

  return (
    <div className={system.container}>
      {error ? (
        <h1>{error}</h1>
      ) : (
        <>
          <h3>Select leagues to predict</h3>

          <div className={system.leagues}>
            {leagueArray.map((league) => (
              <button
                className={classHandler(league, includedLeagues)}
                key={league}
                onClick={() =>
                  toggleHandler(league, setIncludedLeagues, includedLeagues)
                }
              >
                {league} {dates[league]}
              </button>
            ))}
          </div>

          {exclude && (
            <div className={system.excludedContainer}>
              <h3>Select matches to exclude</h3>

              {matchesToDisplay.map((match) => (
                <button
                  key={match.id}
                  className={classHandler(match.id, excludedMatch)}
                  onClick={() =>
                    toggleHandler(match.id, setExcludedMatch, excludedMatch)
                  }
                >
                  {`${match.home_team_name} vs ${match.away_team_name}`}:{" "}
                  {new Date(match.match_date).getDate()}
                </button>
              ))}
            </div>
          )}
        </>
      )}

      <div className={system.btnsContainer}>
        <button className={system.closeBtn} onClick={() => setOpen(false)}>
          Close panel
        </button>
        {showSendBtn && (
          <button className={system.sendBtn} onClick={sendHandler}>
            {btnText}
          </button>
        )}
        {includedLeagues.length > 0 && (
          <button
            className={system.closeBtn}
            onClick={() => setExcludeOpen(!excludeOpen)}
          >
            {excludeOpen ? "Close Matches" : "Exclude Matches"}
          </button>
        )}
      </div>
    </div>
  );
}
