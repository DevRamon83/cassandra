import { useLocation } from "react-router-dom";

export default function Footer() {
  const { pathname } = useLocation();
  if (pathname === "/") return null;

  return <footer>footer</footer>;
}
