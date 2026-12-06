import { endpoints } from "../../../shared";
import { classes } from "../constants/classes";

interface AuthEndpointProps {
  type: string;
  setType: (value: string) => void;
}

export default function AuthEndpoint({ type, setType }: AuthEndpointProps) {
  const { auth } = classes;
  return (
    <div className={auth.menu}>
      {endpoints.map((endpoint) => (
        <button
          key={endpoint}
          className={`${auth.endpoint}${type === endpoint ? "-active" : ""}`}
          onClick={() => setType(endpoint)}
        >
          {endpoint}
        </button>
      ))}
    </div>
  );
}
