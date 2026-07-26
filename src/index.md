---
title: Introduction · Docs
description: Welcome to the Docs — a beautiful API documentation site.
---
# Introduction

Welcome to the official documentation. This reference covers everything you need to integrate with our API — from authentication to advanced querying and webhooks.

## Overview

Our REST API lets you programmatically manage posts, users, comments, and categories. It follows predictable resource-oriented URLs, accepts JSON request bodies, and returns JSON responses.

All requests must be authenticated using a Bearer token. Rate limits apply per API key and are described in the [Rate Limits](/resources/rate-limits) section.

## Installation

Install the official SDK via npm, yarn, or pnpm:

```sh
npm install @docs/sdk
```

## Quick Example

```ts
import { Client } from '@docs/sdk'

const client = new Client({ apiKey: process.env.API_KEY })

const posts = await client.posts.list({ limit: 10 })
console.log(posts.data)
```

## Next Steps

- [Quick Start](/quick-start) — a step-by-step guide to your first API call.
- [API Reference / Posts](/api-reference/posts/) — full endpoint documentation.
- [Guides / Configuration](/guides/configuration) — client setup and environment options.
