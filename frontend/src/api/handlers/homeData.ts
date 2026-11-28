import { API_URLS } from "../../constants/apiUrls.ts";
import { fetchData } from "../fetchData.ts";
import type { HomeDataResponse } from "../../typings/apiInterfaces.ts";

const homeData = async (signal: AbortSignal) => {
  const { base, bet } = API_URLS;
  const apiUrl = base + bet.homeData;

  const method = "GET";
  const credentials = "include";
  const response = await fetchData<HomeDataResponse>(
    apiUrl,
    method,
    credentials,
    null,
    { signal },
  );

  return response;
};

export default homeData;
