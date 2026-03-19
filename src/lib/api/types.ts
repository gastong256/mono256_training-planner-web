export type ApiMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export type ApiRequestOptions = Omit<RequestInit, "body" | "method"> & {
  body?: BodyInit | object;
  query?: Record<string, string | number | boolean | undefined>;
};
