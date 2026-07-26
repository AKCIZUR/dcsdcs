---
title: Create Comment · API Reference
description: Create a new comment on a post.
---

# Create Comment

<div class="endpoint-line"><span class="method post">POST</span><code>/comments</code></div>

Create a new comment on a post.

## Body Parameters

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `post_id` | integer | Yes | ID of the post to comment on |
| `content` | string | Yes | Comment content |

## Request Body

```json
{
  "post_id": 1,
  "content": "This is a really helpful article, thanks!"
}
```

## Response

```json
{
  "id": 99,
  "content": "This is a really helpful article, thanks!",
  "post_id": 1,
  "author": {
    "id": 3,
    "name": "Alice Brown"
  },
  "created_at": "2024-07-01T14:20:00Z"
}
```

## Errors

- `400 Bad Request`
- `401 Unauthorized`
- `422 Validation Error`

<div class="pager">
<a href="/api-reference/comments/"><span class="label">Previous</span><span class="title">List Comments</span></a>
<a href="/api-reference/categories/"><span class="label">Next</span><span class="title">List Categories</span></a>
</div>
