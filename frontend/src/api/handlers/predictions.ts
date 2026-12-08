import { API_URLS } from "../../constants/apiUrls.ts";
import { fetchData } from "../fetchData.ts";
import type { StandardResponse } from "../../typings/apiInterfaces.ts";

interface Data {
  leagues: string[];
  matches: string[];
}

const predictions = async (data: Data) => {
  const { base, bet } = API_URLS;
  const apiUrl = base + bet.predictions;

  const method = "POST";
  const credentials = "include";
  const response = await fetchData<StandardResponse>(
    apiUrl,
    method,
    credentials,
    data,
  );

  return response;
};

export default predictions;
