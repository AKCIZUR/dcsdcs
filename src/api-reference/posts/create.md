---
title: Create Post · API Reference
description: Create a new post.
---

# Create Post

<div class="endpoint-line"><span class="method post">POST</span><code>/posts</code></div>

Create a new post.

## Body Parameters

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `title` | string | Yes | Title of the post (max 255 chars) |
| `content` | string | Yes | Full content of the post (Markdown supported) |
| `status` | string | No | Publication status: draft or published (default: draft) |
| `author_id` | integer | Yes | ID of the author |
| `category_id` | integer | No | ID of the category |

## Request Body

```json
{
  "title": "My New Post",
  "content": "# Hello World\n\nThis is the post content.",
  "status": "published",
  "author_id": 1
}
```

## Response

```json
{
  "id": 42,
  "title": "My New Post",
  "content": "# Hello World\n\nThis is the post content.",
  "status": "published",
  "author": {
    "id": 1,
    "name": "John Doe"
  },
  "created_at": "2024-06-01T12:00:00Z",
  "updated_at": "2024-06-01T12:00:00Z"
}
```

## Errors

- `400 Bad Request`
- `401 Unauthorized`
- `422 Validation Error`

<div class="pager">
<a href="/api-reference/posts/"><span class="label">Previous</span><span class="title">List Posts</span></a>
<a href="/api-reference/posts/get"><span class="label">Next</span><span class="title">Get Post</span></a>
</div>
