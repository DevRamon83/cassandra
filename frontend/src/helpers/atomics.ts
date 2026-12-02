export const getRowClass = (
  index: number,
  eventClass: string,
  oddClass: string,
) => {
  return index % 2 === 0 ? eventClass : oddClass;
};

export const defineResult = (team1: number, team2: number) => {
  if (team1 === team2) return "d";
  if (team1 > team2) return "w";
  return "l";
};

export const definePoints = (result: string) => {
  if (result === "w") return 3;
  if (result === "l") return 0;
  return 1;
};

export const getPercentage = (value1: number, value2: number) => {
  return Math.round((value1 / value2) * 100);
};

export const getLastTuesday = () => {
  const now = new Date();
  const day = now.getDay();
  const diff = (day + 5) % 7;
  const lastTuesday = new Date(now);
  lastTuesday.setDate(now.getDate() - diff);
  lastTuesday.setHours(0, 0, 0, 0);
  return lastTuesday.getTime();
};
