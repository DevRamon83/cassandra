import type { Context } from "hono";
import { hash } from "argon2";
import { authQuery } from "../queries/authQuery.ts";
import { client } from "../db.ts";
import { handleErrorResponse } from "../helpers/handleErrorResponse.ts";
import { errors, getCurrentSeason } from "../../shared/index.ts";
import { newCookies } from "../services/newCookies.ts";

export const signup = async (c: Context) => {
  try {
    const { username, psw } = c.get("auth");
    const hashPsw = await hash(psw);
    const query = authQuery(username, hashPsw);

    const resp = await client.query(query.text, query.values);

    if (resp.rowCount === 0)
      return handleErrorResponse(c, errors.userExists, 400, false);

    const createdCookies = await newCookies(c, username, resp.rows[0].id);

    if (!createdCookies)
      return handleErrorResponse(c, errors.invalidStandard, 400, true);

    const data = {
      username: username,
      id: resp.rows[0].id,
      bankroll_id: null,
      initial_budget: null,
      current_budget: null,
      season: getCurrentSeason(),
    };

    return c.json({ error: false, data }, 200);
  } catch (err) {
    const error = err as Error;
    console.log(error);
    return c.json({ error: true, errorMsg: error.message }, 500);
  }
};
