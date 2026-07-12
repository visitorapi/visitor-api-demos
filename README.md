# visitor-api-demos

Live-demo source for VisitorAPI blog posts. One subfolder per post,
each containing the code that backs a CodePen and/or StackBlitz
embed linked from that post.

Repo: `github.com/visitorapi/visitor-api-demos` (origin added
separately after this scaffold is created).

## Layout

```
<post-slug>/
├── stackblitz/   # pushed to / imported from StackBlitz — connect via
│                 # stackblitz.com/github/visitorapi/visitor-api-demos/tree/main/<post-slug>/stackblitz
└── codepen/      # reference source only — CodePen has no GitHub sync on the
                   # free plan, so this is manually copy-pasted into the Pen editor
```

## Demos

| Post | Folder | CodePen project ID | StackBlitz project ID |
|------|--------|---------------------|------------------------|
| [Detect visitor country and currency in JavaScript](https://www.visitorapi.com/blog/detect-visitor-country-currency-javascript/) | `detect-country-currency-js/` | `qyM0DVjnggbvnoZZDulB` | `zRrvdhQbOcgRnvh7LANO` |

Each demo project ID above is a dedicated VisitorAPI project (not
shared with any other traffic), with its allowed-domains list scoped
to the platform's preview domain — `cdpn.io` / `codepen.io` for
CodePen, `staticblitz.com` for StackBlitz.
