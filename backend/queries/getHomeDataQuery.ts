export const getHomeDataQuery = (userID: string) => {
  const sqlQuery = `
    SELECT
  (
    SELECT COALESCE(json_agg(json_build_object('prediction_result', p.prediction_result)), '[]'::json)
    FROM predictions p
    WHERE p.prediction_result IS NOT NULL
  ) AS predictions,
  (
    SELECT COALESCE(json_agg(json_build_object('won', b.won)), '[]'::json)
    FROM bets b
    WHERE b.user_id = $1 AND b.won IS NOT NULL
  ) AS bets;

  `;

  return {
    text: sqlQuery,
    values: [userID],
  };
};
