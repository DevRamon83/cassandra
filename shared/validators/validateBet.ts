import { outcomes } from "../constants/atomics";
import { isPositiveNum, notANum, notAString } from "../guards/atomics";
import type { NewBet } from "../typings/atomics";

export const validateBet = (data: NewBet) => {
  const dataKeys = Object.keys(data);

  if (dataKeys.length !== 3) return { error: "dataKeys" };

  if (notANum(data.bonus)) return { error: "bonus" };
  if (data.bonus < 0) return { error: "bonus" };

  if (notANum(data.stake)) return { error: "stake" };
  if (!isPositiveNum(data.stake)) return { error: "stake" };
  if (data.stake >= 100) return { error: "stake" };

  const items = data.bet;
  if (!Array.isArray(items) || items.length === 0) return { error: "items" };

  for (const item of items) {
    const itemKeys = Object.keys(item);
    if (itemKeys.length !== 3) return { error: "items" };

    const outcome = item.outcome;
    if (!outcomes.includes(outcome.toUpperCase())) return { error: "outcome" };

    if (notANum(item.odds)) return { error: "odds" };
    if (!isPositiveNum(item.odds)) return { error: "odds" };

    if (notAString(item.matchId, "matchId")) return { error: "matchId" };
  }

  return { error: false };
};
