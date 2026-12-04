import { classes } from "../constants/classes";

interface Props {
  easyWin: number;
}

export default function NoLowerRisk({ easyWin }: Props) {
  const { bets } = classes;
  return (
    <div className={bets.pyramidHeaderFallback}>
      Dude, there's no math trick that can lower the risk on this one — even
      your safest picks are long shots ({easyWin}% win chance). If you want to
      play it for the thrill, keep the stake tiny and enjoy the ride!
    </div>
  );
}
