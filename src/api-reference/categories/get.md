---
title: Get Category · API Reference
description: Retrieves a single category including its description and post count.
---

# Get Category

<div class="endpoint-line"><span class="method get">GET</span><code>/categories/{id}</code></div>

Retrieves a single category including its description and post count.

## Path Parameters

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | integer | Yes | The ID of the category to retrieve |

## Response

```json
{
  "id": 1,
  "name": "Technology",
  "slug": "technology",
  "description": "Posts about software and technology.",
  "post_count": 24,
  "created_at": "2023-06-01T00:00:00Z"
}
```

## Errors

- `401 Unauthorized`
- `404 Not Found`

<div class="pager">
<a href="/api-reference/categories/"><span class="label">Previous</span><span class="title">List Categories</span></a>
<a href="/guides/configuration"><span class="label">Next</span><span class="title">Configuration</span></a>
</div>
