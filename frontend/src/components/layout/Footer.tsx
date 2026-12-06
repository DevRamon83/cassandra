import { useLocation } from "react-router-dom";

export default function Footer() {
  const { pathname } = useLocation();
  const hide = pathname === "/" ? "footer-hide" : "";

  return (
    <footer className={hide}>
      Educational & portfolio project only. No real money is wagered or
      accepted. Predictions are statistical insights, not financial or betting
      advice
    </footer>
  );
}
