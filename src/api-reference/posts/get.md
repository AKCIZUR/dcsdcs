---
title: Get Post · API Reference
description: Retrieves a single post by its unique identifier, including full content and related objects.
---

# Get Post

<div class="endpoint-line"><span class="method get">GET</span><code>/posts/{id}</code></div>

Retrieves a single post by its unique identifier, including full content and related objects.

## Path Parameters

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | integer | Yes | The ID of the post to retrieve |

## Response

```json
{
  "id": 1,
  "title": "Hello World",
  "content": "# Hello World\n\nFull post content here.",
  "excerpt": "This is a post excerpt...",
  "status": "published",
  "author": {
    "id": 1,
    "name": "John Doe"
  },
  "category": {
    "id": 2,
    "name": "Technology"
  },
  "created_at": "2024-01-01T00:00:00Z",
  "updated_at": "2024-01-15T08:30:00Z"
}
```

## Errors

- `401 Unauthorized`
- `404 Not Found`

<div class="pager">
<a href="/api-reference/posts/create"><span class="label">Previous</span><span class="title">Create Post</span></a>
<a href="/api-reference/posts/update"><span class="label">Next</span><span class="title">Update Post</span></a>
</div>
