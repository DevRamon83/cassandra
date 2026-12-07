import Spinner from "./Spinner";

interface Props {
  fallbackClass: string;
}

export default function RenderFallback({ fallbackClass }: Props) {
  return (
    <div className={fallbackClass}>
      <h3>
        This website is hosted on a free tier, so it might take up to 30–50
        seconds for the server to wake up and respond.
      </h3>
      <Spinner />
    </div>
  );
}
