import { useLocation } from "react-router-dom";

export default function Footer() {
  const { pathname } = useLocation();
  const hide = pathname === "/" ? "nav-hide" : "";

  return <footer className={hide}>footer</footer>;
}
