---
title: API Reference · Docs
description: Complete reference documentation for the REST API.
---
# API Reference

Complete reference for all available REST API endpoints. All requests require a valid Bearer token in the `Authorization` header.

## Posts

Create, read, update, and delete posts.

| Method | Path | Label |
| --- | --- | --- |
| GET | `/posts` | [List Posts](/api-reference/posts/) |
| POST | `/posts` | [Create Post](/api-reference/posts/create) |
| GET | `/posts/{id}` | [Get Post](/api-reference/posts/get) |
| PATCH | `/posts/{id}` | [Update Post](/api-reference/posts/update) |
| DELETE | `/posts/{id}` | [Delete Post](/api-reference/posts/delete) |

## Users

Retrieve and manage users.

| Method | Path | Label |
| --- | --- | --- |
| GET | `/users` | [List Users](/api-reference/users/) |
| GET | `/users/{id}` | [Get User](/api-reference/users/get) |

## Comments

Manage comments on posts.

| Method | Path | Label |
| --- | --- | --- |
| GET | `/comments` | [List Comments](/api-reference/comments/) |
| POST | `/comments` | [Create Comment](/api-reference/comments/create) |

## Categories

Browse and retrieve categories.

| Method | Path | Label |
| --- | --- | --- |
| GET | `/categories` | [List Categories](/api-reference/categories/) |
| GET | `/categories/{id}` | [Get Category](/api-reference/categories/get) |
