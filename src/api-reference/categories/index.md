---
title: List Categories · API Reference
description: Returns all available categories with their post counts. This endpoint does not support pagination as the total number of categories is typically small.
---

# List Categories

<div class="endpoint-line"><span class="method get">GET</span><code>/categories</code></div>

Returns all available categories with their post counts. This endpoint does not support pagination as the total number of categories is typically small.

## Response

```json
{
  "data": [
    {
      "id": 1,
      "name": "Technology",
      "slug": "technology",
      "post_count": 24
    },
    {
      "id": 2,
      "name": "Design",
      "slug": "design",
      "post_count": 12
    }
  ],
  "meta": {
    "total": 6
  }
}
```

## Errors

- `401 Unauthorized`
- `429 Too Many Requests`

<div class="pager">
<a href="/api-reference/comments/create"><span class="label">Previous</span><span class="title">Create Comment</span></a>
<a href="/api-reference/categories/get"><span class="label">Next</span><span class="title">Get Category</span></a>
</div>
