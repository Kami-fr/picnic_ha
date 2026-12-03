# Contributing to Picnic HA

Thank you for your interest in Picnic HA.

## Development Workflow

- Create a branch from `main`.
- Keep commits small and focused.
- Use Conventional Commits.

## Branches

- `main` → The one permanent branch. Every commit on it passes CI; a release is a tag on it.
- Work happens on short-lived branches from `main`, merged back when green.

## Commit examples

```text
feat: add the search action

fix: keep the auth token after a second factor

docs: describe the probe
```

## The panel

Its source is in `frontend/` (Lit, TypeScript, Vite). Its output,
`custom_components/picnic_ha/www/index.js`, is committed: run `npm ci`, then
`npm test` and `npm run build`, and commit the bundle with the change.

## The Picnic API

Picnic publishes no API: the integration talks to the endpoints of its mobile
app, which change without notice. Before relying on an endpoint, check it on a
real account with `scripts/probe.py` (see `docs/probe.md`). Never commit a raw
answer: it holds an address, orders and names.

## Goal

Picnic HA should look and feel like an official Home Assistant integration.
