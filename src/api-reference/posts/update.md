---
title: Update Post · API Reference
description: Update an existing post.
---

# Update Post

<div class="endpoint-line"><span class="method patch">PATCH</span><code>/posts/{id}</code></div>

Update an existing post.

## Path Parameters

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | integer | Yes | The ID of the post to update |
| `title` | string | No | New title for the post |
| `content` | string | No | New content for the post |
| `status` | string | No | New status: draft or published |

## Request Body

```json
{
  "title": "Updated Post Title",
  "status": "published"
}
```

## Response

```json
{
  "id": 1,
  "title": "Updated Post Title",
  "status": "published",
  "updated_at": "2024-06-15T10:00:00Z"
}
```

## Errors

- `400 Bad Request`
- `401 Unauthorized`
- `404 Not Found`
- `422 Validation Error`

<div class="pager">
<a href="/api-reference/posts/get"><span class="label">Previous</span><span class="title">Get Post</span></a>
<a href="/api-reference/posts/delete"><span class="label">Next</span><span class="title">Delete Post</span></a>
</div>
