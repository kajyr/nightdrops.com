## Agent skills

### Issue tracker

Issues and specs live in GitHub Issues (`kajyr/nightdrops.com`), managed with the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Default vocabulary: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.

## Formatting

After editing HTML or Nunjucks templates, run `npm run format`. CI runs `npm run format:check`. Whitespace inside the home page sentence is visible to readers, so keep the `><` line breaks that Prettier produces.
