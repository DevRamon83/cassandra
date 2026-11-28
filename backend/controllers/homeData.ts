import type { Context } from "hono";
import { errors, type SingleBet } from "../../shared/index.ts";
import { handleErrorResponse } from "../helpers/handleErrorResponse.ts";
import { client } from "../db.ts";
import { getPredictionsQuery } from "../queries/getPredictionsQuery.ts";
import { getHomeDataQuery } from "../queries/getHomeDataQuery.ts";
import type { predictionDB } from "../typings/atomics.ts";

export const homeData = async (c: Context) => {
  const userID = Bun.env.ADMIN_ID;

  try {
    const query = getHomeDataQuery(userID!);

    if (!query)
      return handleErrorResponse(c, errors.invalidStandard, 400, false);

    const { rows } = await client.query(query.text, query.values);

    const { predictions, bets } = rows[0];

    const predictionsWon = predictions.filter(
      (prediction: predictionDB) => prediction.prediction_result,
    );
    const betsWon = bets.filter((bet: SingleBet) => bet.won);

    const data = {
      bets: bets.length,
      predictions: predictions.length,
      betsWon: betsWon.length,
      predictionsWon: predictionsWon.length,
    };

    return c.json({ error: false, data }, 200);
  } catch (err) {
    const error = err as Error;

    return c.json({ error: true, errorMsg: error.message }, 500);
  }
};
