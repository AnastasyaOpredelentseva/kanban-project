export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

export class HttpError extends Error {
  status: number
  url: string

  constructor(args: { message: string; status: number; url: string }) {
    super(args.message)
    this.name = 'HttpError'
    this.status = args.status
    this.url = args.url
  }
}

export async function requestJson<T>(
  url: string,
  options?: { method?: HttpMethod; body?: unknown; headers?: HeadersInit },
): Promise<T> {
  const res = await fetch(url, {
    method: options?.method ?? 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(options?.headers ?? {}),
    },
    body: options?.body === undefined ? undefined : JSON.stringify(options.body),
  })

  if (!res.ok) {
    throw new HttpError({
      message: `Request failed with status ${res.status}`,
      status: res.status,
      url,
    })
  }

  return (await res.json()) as T
}

