import { env } from "@/lib/config/env";

import { HttpError } from "./http-error";
import type { ApiMethod, ApiRequestOptions } from "./types";

function createUrl(pathname: string, query?: ApiRequestOptions["query"]) {
  const baseUrl = env.NEXT_PUBLIC_API_URL.endsWith("/")
    ? env.NEXT_PUBLIC_API_URL
    : `${env.NEXT_PUBLIC_API_URL}/`;
  const normalizedPathname = pathname.startsWith("/")
    ? pathname.slice(1)
    : pathname;
  const url = new URL(normalizedPathname, baseUrl);

  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined) {
        url.searchParams.set(key, String(value));
      }
    }
  }

  return url;
}

function buildBody(body: ApiRequestOptions["body"]) {
  if (!body) {
    return undefined;
  }

  if (
    body instanceof FormData ||
    body instanceof URLSearchParams ||
    typeof body === "string"
  ) {
    return body;
  }

  return JSON.stringify(body);
}

async function request<TResponse>(
  method: ApiMethod,
  pathname: string,
  options: ApiRequestOptions = {},
) {
  const { body, headers, query, ...restOptions } = options;
  const requestHeaders = new Headers(headers);

  if (
    body &&
    !(body instanceof FormData) &&
    !(body instanceof URLSearchParams)
  ) {
    requestHeaders.set("Content-Type", "application/json");
  }

  const response = await fetch(createUrl(pathname, query), {
    method,
    body: buildBody(body),
    headers: requestHeaders,
    cache: "no-store",
    ...restOptions,
  });

  if (!response.ok) {
    const errorPayload: unknown = await response
      .json()
      .catch(async () => response.text().catch(() => undefined));

    throw new HttpError(
      `API request failed with status ${String(response.status)}`,
      response.status,
      errorPayload,
    );
  }

  if (response.status === 204) {
    return undefined as TResponse;
  }

  return (await response.json()) as TResponse;
}

export const apiClient = {
  get: <TResponse>(pathname: string, options?: ApiRequestOptions) =>
    request<TResponse>("GET", pathname, options),
  post: <TResponse>(pathname: string, options?: ApiRequestOptions) =>
    request<TResponse>("POST", pathname, options),
  put: <TResponse>(pathname: string, options?: ApiRequestOptions) =>
    request<TResponse>("PUT", pathname, options),
  patch: <TResponse>(pathname: string, options?: ApiRequestOptions) =>
    request<TResponse>("PATCH", pathname, options),
  delete: <TResponse>(pathname: string, options?: ApiRequestOptions) =>
    request<TResponse>("DELETE", pathname, options),
};
