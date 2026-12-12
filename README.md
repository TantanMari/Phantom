# Signal — Company Intelligence

A static, no-build web app for rapid company research.

## Run locally

From this folder:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Publish to the web

This is a static site: upload the contents of this folder to GitHub Pages, Netlify Drop, Cloudflare Pages, or Vercel. No build command is required.

## Data behavior

- The app opens with a polished Tata Motors research brief.
- Searching any company prepares a generic research workspace.
- **Refresh sources** queries GDELT's open-news index from the browser and links each result to its original publisher.
- Financial, value-chain, peer, and management sections use starter research data. For production use, connect each section to your licensed/authoritative data provider or filing-ingestion service and retain the existing source/verification labelling.

The app is designed as a research workspace and is not investment advice.
