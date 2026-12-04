import { classes } from "../constants/classes";

export default function BankrollText() {
  return (
    <>
      <h2>Why do we bet?</h2>
      <p>
        We bet to have fun, and obviously, we have more fun when we win. If,
        instead, we find ourselves having more fun when we lose,{" "}
        <b>it means we have a problem</b>, and the only way to deal with it is
        to stop. Unfortunately, knowing when to stop is never easy; if it were,
        there wouldn't be so many people ruining their lives over what was
        supposed to be just a game.
      </p>
      <h2>So, how do we keep a game from ruining our lives?</h2>
      <p className={classes.bankroll.exception}>
        It’s easier than you think. Just like in any game, winning takes 3
        things:
      </p>
      <ol className={classes.bankroll.olException}>
        <li>
          <b>RULES</b>
        </li>
        <li>
          <b>DISCIPLINE</b>
        </li>
        <li>
          <b>STRATEGY</b>
        </li>
      </ol>
      <p>
        <u>Football works the same way, right</u>? <br />
        Even the most talented players have to follow the rules to win
        (otherwise they get sent off, leaving their team down to ten men), have
        discipline (training constantly), and follow a strategy. For anyone
        placing bets, it’s the exact same thing.
      </p>
      <h2>So, what are the rules you need to follow?</h2>
      <ol>
        <li>
          <b>SET A SEASONAL BUDGET</b>: We need to make sure losing isn't a
          tragedy.
        </li>
        <li>
          <b>ONE PERCENT ONLY</b>: If you make €1,000 a month, never bet more
          than €10 a week.
        </li>
        <li>
          <b>STICK TO YOUR BUDGET</b>: Breaking it even once is a red flag.
          Don't try to handle it alone—stop immediately and ask for help.
        </li>
        <li>
          <b>TRY, DON'T TAKE A CHANCE</b>: If you think you've found a foolproof
          system to win, well, good for you—but before putting real money on it,
          TEST IT!
        </li>
      </ol>
      <p>
        Now that we've set our rules and know how dangerous it can become to
        stop following them, we can start playing! Set your weekly budget—once
        we know that, we'll automatically calculate your seasonal budget.
      </p>
    </>
  );
}
