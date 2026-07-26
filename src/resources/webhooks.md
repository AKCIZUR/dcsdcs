---
title: Webhooks · Docs
description: Subscribe to real-time events via webhooks.
---
# Webhooks

Webhooks let you subscribe to real-time events in your application. When an event occurs, we send an HTTP POST to your endpoint with a signed JSON payload.

## Overview

Register your endpoint URL in the dashboard under **Settings → Webhooks**. Select the events you want to receive and save. We will immediately send a test ping to verify your URL is reachable.

Your endpoint must respond with HTTP `200` within 10 seconds, otherwise the delivery is retried up to 5 times with exponential backoff.

## Events

| Event | Description |
| --- | --- |
| `post.created` | A new post is created |
| `post.published` | A post is published |
| `post.updated` | A post is updated |
| `post.deleted` | A post is deleted |
| `comment.created` | A comment is created |

## Payload Structure

```json
{
  "event": "post.published",
  "timestamp": "2024-01-01T12:00:00Z",
  "data": {
    "id": 42,
    "title": "New Post",
    "status": "published",
    "author_id": 7
  }
}
```

## Signature Verification

Verify webhook signatures with HMAC SHA-256:

```ts
import crypto from 'crypto'

function verifyWebhook(payload: string, signature: string, secret: string) {
  const expected = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('hex')
  return `sha256=${expected}` === signature
}
```
