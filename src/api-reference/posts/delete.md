---
title: Delete Post · API Reference
description: Permanently deletes a post. This action cannot be undone.
---

# Delete Post

<div class="endpoint-line"><span class="method delete">DELETE</span><code>/posts/{id}</code></div>

Permanently deletes a post. This action cannot be undone.

## Path Parameters

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | integer | Yes | The ID of the post to delete |

## Response

```json
{
  "message": "Post deleted successfully"
}
```

## Errors

- `401 Unauthorized`
- `403 Forbidden`
- `404 Not Found`

<div class="pager">
<a href="/api-reference/posts/update"><span class="label">Previous</span><span class="title">Update Post</span></a>
<a href="/api-reference/users/"><span class="label">Next</span><span class="title">List Users</span></a>
</div>
