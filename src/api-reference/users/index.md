---
title: List Users · API Reference
description: Retrieves a paginated list of users.
---

# List Users

<div class="endpoint-line"><span class="method get">GET</span><code>/users</code></div>

Retrieves a paginated list of users.

## Parameters

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `page` | integer | No | Page number (default: 1) |
| `limit` | integer | No | Items per page (max: 100) |
| `role` | string | No | Filter by role: admin or user |

## Response

```json
{
  "data": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "role": "admin",
      "created_at": "2024-01-01T00:00:00Z"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 42
  }
}
```

## Errors

- `400 Bad Request`
- `401 Unauthorized`
- `429 Too Many Requests`

<div class="pager">
<a href="/api-reference/posts/delete"><span class="label">Previous</span><span class="title">Delete Post</span></a>
<a href="/api-reference/users/get"><span class="label">Next</span><span class="title">Get User</span></a>
</div>
