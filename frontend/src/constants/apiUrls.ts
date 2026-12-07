const API_BASE = import.meta.env.PROD ? "/api" : "http://localhost:3000/api";

export const API_URLS = {
  base: API_BASE,
  ping: `${API_BASE}/ping`,
  apiFootball: {
    leagueData: "/league_data",
    refresh: "/refresh_cache",
    updateMatch: "/match",
    updateDate: "/date",
  },
  bet: {
    predictions: "/predictions",
    bankroll: "/bankroll",
    new: "/new",
    myBets: "/my_bets",
    predictionsOutcomes: "/outcomes",
    cassandra: "/cassandra_bets",
    homeData: "/data",
  },
  auth: {
    login: "/login",
    signup: "/signup",
    logout: "/logout",
    check: "/check",
  },
};
