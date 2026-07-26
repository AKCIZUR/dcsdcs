---
title: Configuration · Docs
description: Configure the client for your application.
---
# Configuration

Tune the SDK client to match your environment and reliability requirements.

## Configuration Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `apiKey` | string | required | API key used for authentication |
| `baseUrl` | string | `https://api.example.com/v1` | Base endpoint for API requests |
| `timeout` | number | `30000` | Request timeout in milliseconds |
| `retries` | number | `2` | Retry attempts on failure |
| `retryDelay` | number | `500` | Delay between retries in milliseconds |

## Interceptors

Use request and response interceptors for logging, auth injection, or response transformation:

```ts
import { Client } from '@docs/sdk'

const client = new Client({
  apiKey: process.env.API_KEY,
  baseUrl: 'https://api.example.com/v1',
  timeout: 10000,      // Request timeout in ms (default: 30000)
  retries: 3,          // Number of retries on failure (default: 2)
  retryDelay: 500,     // Delay between retries in ms
})
```

```ts
client.onRequest((config) => {
  console.log('Request:', config.method, config.url)
  return config
})

client.onResponse((response) => {
  console.log('Response:', response.status)
  return response
})
```

## Environments

- `https://api.example.com/v1` — Production (default)
- `https://sandbox.example.com/v1` — Sandbox (for testing, no rate limits)
