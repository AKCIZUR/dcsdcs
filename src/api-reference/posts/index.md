---
title: List Posts · API Reference
description: Retrieves a list of posts with optional filtering and pagination.
---

# List Posts

<div class="endpoint-line"><span class="method get">GET</span><code>/posts</code></div>

Retrieves a list of posts with optional filtering and pagination.

## Parameters

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `page` | integer | No | Page number (default: 1) |
| `limit` | integer | No | Items per page (max: 100) |
| `author` | string | No | Filter by author ID |
| `status` | string | No | Filter by status (draft, published) |

## Response

```json
{
  "data": [
    {
      "id": 1,
      "title": "Hello World",
      "excerpt": "This is a post excerpt...",
      "status": "published",
      "author": {
        "id": 1,
        "name": "John Doe"
      },
      "created_at": "2024-01-01T00:00:00Z"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 100
  }
}
```

## Errors

- `400 Bad Request`
- `401 Unauthorized`
- `429 Too Many Requests`

<div class="pager">
<a href="/api-reference/"><span class="label">Previous</span><span class="title">API Reference</span></a>
<a href="/api-reference/posts/create"><span class="label">Next</span><span class="title">Create Post</span></a>
</div>
