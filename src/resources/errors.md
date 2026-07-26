---
title: Errors · Docs
description: Error codes and response shapes returned by the API.
---
# Errors

The API uses conventional HTTP status codes to indicate success or failure. Error responses always include a structured JSON body.

## Error Shape

All errors follow this consistent structure:

```json
{
  "error": {
    "code": "validation_error",
    "message": "The title field is required.",
    "details": [
      {
        "field": "title",
        "issue": "required"
      }
    ]
  }
}
```

## Error Codes

| Status | Code | Description |
| --- | --- | --- |
| 400 | `bad_request` | Malformed request syntax or invalid parameters. |
| 401 | `unauthorized` | Missing or invalid authentication token. |
| 403 | `forbidden` | The token does not have permission for this action. |
| 404 | `not_found` | The requested resource could not be found. |
| 422 | `validation_error` | Request body failed validation. See details array. |
| 429 | `rate_limited` | Too many requests. See Retry-After header. |
| 500 | `internal_error` | An unexpected server error occurred. |
| 503 | `service_unavailable` | The service is temporarily unavailable. |
