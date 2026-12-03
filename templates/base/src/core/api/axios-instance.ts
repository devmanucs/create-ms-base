import axios, { isAxiosError } from "axios";

import { ApiError } from "@/core/api/api-error";
import { readErrorMessage } from "@/core/api/unwrap";

export const api = axios.create({ baseURL: "/api" });

api.interceptors.response.use(undefined, (error: unknown) => {
  if (!isAxiosError(error)) throw error;

  const message = readErrorMessage(error.response?.data) ?? error.message;

  throw new ApiError(message, error.response?.status, { cause: error });
});
