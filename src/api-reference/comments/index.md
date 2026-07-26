---
title: List Comments · API Reference
description: Retrieve a paginated list of comments.
---

# List Comments

<div class="endpoint-line"><span class="method get">GET</span><code>/comments</code></div>

Retrieve a paginated list of comments.

## Parameters

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `page` | integer | No | Page number (default: 1) |
| `limit` | integer | No | Items per page (max: 100) |
| `post_id` | integer | No | Filter by post ID |
| `author_id` | integer | No | Filter by author ID |

## Response

```json
{
  "data": [
    {
      "id": 1,
      "content": "Great post! Very informative.",
      "post_id": 1,
      "author": {
        "id": 2,
        "name": "Jane Smith"
      },
      "created_at": "2024-02-10T09:00:00Z"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 8
  }
}
```

## Errors

- `400 Bad Request`
- `401 Unauthorized`
- `429 Too Many Requests`

<div class="pager">
<a href="/api-reference/users/get"><span class="label">Previous</span><span class="title">Get User</span></a>
<a href="/api-reference/comments/create"><span class="label">Next</span><span class="title">Create Comment</span></a>
</div>
