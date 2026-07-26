---
title: Writing Content · Docs
description: Write Markdown content and frontmatter for the API.
---
# Writing Content

Posts support CommonMark Markdown with extensions for syntax highlighting, frontmatter metadata, and embedded media.

## Markdown Support

All standard CommonMark elements are supported, plus GFM tables, task lists, and fenced code blocks with syntax highlighting:

```md
# My Post Title

- [x] Draft outline
- [ ] Publish
- [ ] Share with the team

| Field | Value |
| --- | --- |
| Status | published |
| Author | docs-team |
```

## Frontmatter

Add YAML frontmatter at the top of your document to set metadata. Frontmatter fields override the API body parameters when provided:

```yaml
---
title: My Post Title
status: published
author_id: 1
category_id: 2
tags: ["typescript", "api", "sdk"]
---

# My Post Title

Post content starts here...
```

## Images & Media

Images can be embedded using standard Markdown syntax or hosted externally. URLs are automatically proxied through the CDN and optimized on-the-fly. Maximum upload size is 10 MB per image.
