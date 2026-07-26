---
title: Quick Start · Docs
description: Get up and running with the API in minutes.
---
# Quick Start

Get up and running with the API in under five minutes. Follow these steps to make your first request.

## Prerequisites

- An account with API access enabled
- A valid API key from your dashboard
- curl, Postman, or any HTTP client

## Authenticate

All requests require a Bearer token in the `Authorization` header:

```http
Authorization: Bearer YOUR_API_KEY
```

## First API Call

Fetch a list of posts using curl:

```sh
curl -X GET https://api.example.com/v1/posts \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json"
```

## Response

A successful response returns HTTP 200 with a paginated data array and a meta object:

```json
{
  "data": [
    {
      "id": 1,
      "title": "Hello World",
      "status": "published",
      "created_at": "2024-01-01T00:00:00Z"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 1
  }
}
```

<div class="pager">
<a href="/"><span class="label">Previous</span><span class="title">Introduction</span></a>
<a href="/installation"><span class="label">Next</span><span class="title">Installation</span></a>
</div>