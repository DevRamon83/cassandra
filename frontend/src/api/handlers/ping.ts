import { API_URLS } from "../../constants/apiUrls.ts";
import { fetchData } from "../fetchData.ts";
import type { PingResponse } from "../../typings/apiInterfaces.ts";

const ping = async (signal: AbortSignal) => {
  const apiUrl = API_URLS.ping;

  const method = "GET";
  const credentials = "omit";
  const response = await fetchData<PingResponse>(
    apiUrl,
    method,
    credentials,
    null,
    { signal },
  );

  return response;
};

export default ping;
