---
title: Installation · Docs
description: Install the SDK and set up your project.
---
# Installation

Install the SDK using your preferred package manager and configure your environment.

## Package Managers

Using npm:

```sh
npm install @docs/sdk
```

Using yarn:

```sh
yarn add @docs/sdk
```

Using pnpm:

```sh
pnpm add @docs/sdk
```

## Environment Variables

Create a `.env` file at the root of your project:

```dotenv
API_KEY=your_api_key_here
API_BASE_URL=https://api.example.com/v1
```

## Initialize Client

Import and initialize the client at the entry point of your application:

```ts
import { Client } from '@docs/sdk'

const client = new Client({
  apiKey: process.env.API_KEY,
  baseUrl: process.env.API_BASE_URL,
})
```

<div class="pager">
<a href="/quick-start"><span class="label">Previous</span><span class="title">Quick Start</span></a>
<a href="/sdk-support"><span class="label">Next</span><span class="title">SDK Support</span></a>
</div>