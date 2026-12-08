import { useState } from "react";
import { classes } from "../../constants/classes.ts";
import predictions from "../../api/handlers/predictions.ts";
import ReleasePredictions from "./ReleasePredictions.tsx";

export default function Predictions() {
  const { system } = classes;

  type StatusType = keyof typeof system;

  const [response, setResponse] = useState<StatusType>("predictions");
  const [open, setOpen] = useState(false);

  const sendData = async (leagues: string[], matches: string[]) => {
    const data = { leagues, matches };
    if (response !== "predictions") return;
    setOpen(false);
    setResponse("wait");
    const resp = await predictions(data);

    if (resp.error) {
      setResponse("error");
    } else {
      setResponse("success");
    }
  };

  return (
    <>
      <button className={system[response]} onClick={() => setOpen(true)}>
        {response}
      </button>

      {open && (
        <ReleasePredictions
          setOpen={setOpen}
          sendData={sendData}
          response={response}
        />
      )}
    </>
  );
}
