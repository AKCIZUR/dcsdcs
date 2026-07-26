---
title: Get User · API Reference
description: Retrieves a single user by their unique identifier.
---

# Get User

<div class="endpoint-line"><span class="method get">GET</span><code>/users/{id}</code></div>

Retrieves a single user by their unique identifier.

## Path Parameters

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | integer | Yes | The ID of the user to retrieve |

## Response

```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "role": "admin",
  "bio": "Software engineer and open-source contributor.",
  "created_at": "2024-01-01T00:00:00Z"
}
```

## Errors

- `401 Unauthorized`
- `404 Not Found`

<div class="pager">
<a href="/api-reference/users/"><span class="label">Previous</span><span class="title">List Users</span></a>
<a href="/api-reference/comments/"><span class="label">Next</span><span class="title">List Comments</span></a>
</div>
