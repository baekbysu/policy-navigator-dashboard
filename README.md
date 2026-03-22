# Policy Navigator Dashboard (static)

This folder is a GitHub Pages–friendly static site.

## Update data

Generate `data/cards.json` from the workspace:

```bash
/home/ubuntu/.openclaw/workspace/.venv/bin/python \
  /home/ubuntu/.openclaw/workspace/policy_navigator/export_cards_json.py
```

## Publish via GitHub Pages

1. Create a GitHub repo (public) e.g. `policy-navigator-dashboard`
2. Copy this folder contents to the repo root
3. Enable Pages: Settings → Pages → Deploy from branch (main / root)

