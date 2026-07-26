---
title: Rate Limits · Docs
description: Understand API rate limiting and how to handle 429 responses.
---
# Rate Limits

Rate limits are enforced per API key to ensure fair usage. Exceeding a limit returns a `429 Too Many Requests` response.

## Limits by Plan

| Plan | Requests / min | Requests / day |
| --- | ---: | ---: |
| Free | 60 | 1,000 |
| Starter | 300 | 10,000 |
| Pro | 1,000 | 100,000 |
| Enterprise | Unlimited | Unlimited |

## Rate Limit Headers

Every API response includes the following headers:

- `X-RateLimit-Limit` — Total requests allowed in the current window
- `X-RateLimit-Remaining` — Requests remaining in the current window
- `X-RateLimit-Reset` — Unix timestamp when the window resets
- `Retry-After` — Seconds to wait before retrying (only on 429)

## Handling 429s

When rate-limited, pause requests until the `Retry-After` header elapses. The SDK handles this automatically when `retries` is set to a value greater than 0.
