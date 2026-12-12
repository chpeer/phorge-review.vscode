# Contributing

Thanks for helping out. Bug reports and pull requests are welcome via
[GitHub issues](https://github.com/chpeer/phorge-review.vscode/issues). The
project is licensed under Apache-2.0.

## Prerequisites

- Node.js 26 (what CI uses) and npm
- VS Code `^1.146.0` (see `engines.vscode` in `package.json`)
- git, which the extension shells out to
- A Phorge/Phabricator instance with a Conduit token in `~/.arcrc` to try it
  against. See **Setup** in the [README](README.md).

## Getting started

```sh
npm install
npm run compile  # type-check and build to out/
npm run watch    # rebuild on change
npm test         # compile and run the unit tests
npm run package  # build the .vsix
```

## Running and debugging

The extension needs VS Code's extension host, because the `vscode` module only
exists there. **Don't run `node out/extension.js`**; it fails with
`Cannot find module 'vscode'`.

1. Open this repo in VS Code.
2. Press F5 and pick **Run Extension** (`.vscode/launch.json`). This compiles
   and opens an Extension Development Host window.
3. In that window, open a repository whose `.arcconfig` sets
   `phabricator.uri`, or set `phabreview.host`, then open the Phabricator view
   in the activity bar.

Use `npm run watch` and **Developer: Reload Window** in the host window to pick
up changes.

## Code layout

| File | Role |
|---|---|
| `extension.ts` | Activation and command registration |
| `conduit.ts` | Conduit HTTP client; `~/.arcrc` and `.arcconfig` parsing |
| `phab.ts` | Phabricator types and API calls (revisions, diffs, comments) |
| `store.ts` | Active-review state (`ReviewStore`) |
| `git.ts` | git operations (review branch, base commit) |
| `trees.ts`, `overview.ts` | Sidebar views and the revision overview webview |
| `comments.ts` | Inline comment threads and drafts |
| `decorations.ts`, `fileDecorations.ts` | Change highlighting and file badges |
| `diffParse.ts`, `content.ts` | Diff-to-line mapping; base-side virtual documents |

The core flow is: open a revision, check it out onto a local
`phabreview/D<revision>/<diff>` branch, diff each file against the base commit,
collect draft inline comments, then publish them with the review action.

## Tests

Tests live in `src/test/` and run with `node --test` (no VS Code host), so
they currently cover `diffParse`, `git` and `phab`. Anything that imports
`vscode` can't be unit-tested this way. Keep logic in pure modules like
`diffParse.ts` and keep the VS Code glue thin. Add or update tests with any
change to those modules.

## Pull requests

- CI runs `npm test` and builds the `.vsix` on every PR, so run `npm test`
  locally first.
- Keep changes focused. Splitting a PR into reviewable commits (core change
  first, then its follow-on impacts) is appreciated.
- Update [CHANGELOG.md](CHANGELOG.md) for user-visible changes.
- Note any new limitation of the stock Conduit API in the README's
  **Limitations** section.

## Releases (maintainers)

Releases are published to the VS Code Marketplace by the manual **Publish**
workflow (`.github/workflows/publish.yml`) for a chosen release tag. It needs
the `VSCE_PAT` repository secret.
