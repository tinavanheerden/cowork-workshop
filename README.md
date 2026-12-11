# Cowork and Dynamics 365 Finance and operations

A light, responsive, dependency-free workshop site for GitHub Pages, focused on ERP use cases for finance and operations in Dynamics 365.

## Preview locally

With Node.js installed, run:

```sh
node tools/serve.mjs
```

Open http://127.0.0.1:4173. Stop the preview with Ctrl+C.
There is no dependency installation or build step.

## Workshop experience

- Two activity tiles and a chapter-based reader with previous/next navigation.
- Activity 1 includes all three exercise steps and both example hints from the supplied workshop document.
- Editable answers, scenario prompts, and manually completed chapter progress for both activities are saved in local browser storage, not sent to a server. Avoid sensitive content on shared devices. Reset deletes both activities' saved answers and progress; download exports a plain-text copy of their answers and notes.
- The suitability check stops at the first "no" and suggests the source document's better first move. Changing an earlier answer clears later answers.
- Activity 2, **Get Started Inside Cowork**, covers web or desktop access, optional workshop tenant sign-in and MFA, the Dynamics 365 ERP apps plugin and Finance & Operations connector, a read-only purchase-order test prompt, prompt best practices, scenario practice based on Activity 1, and converting that process into a reusable skill tested in a new chat with the original scenario prompt. Workshop users confirm their assigned environment with their facilitator; own-environment users substitute their own vendor and legal entity. ERP guidance is condensed from [Microsoft Learn](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/fin-ops/copilot/use-copilot-cowork-erp).
- The source document refers to an Activity 2 scoring exercise. That reference is adapted to a future deeper scoring exercise because this workshop's second activity is the Cowork lab, not a scoring lab.

## Add or edit activities

Edit `site/labs.js`. Each activity defines a title, label, and chapters with a stable `id`, title, time, eyebrow, heading, intro, and authored HTML body. The chapter sidebar is generated automatically. Add a corresponding home tile in `site/app.js` when adding an activity.

Keep chapter HTML trusted and maintained by the site author; it is not an untrusted Markdown or HTML upload feature. Interactive inputs and persistence for both activities are wired in `site/app.js`. Completion IDs for Activity 1 retain their original chapter IDs for compatibility; other activities use `activityId/chapterId` to keep progress separate. Use unique `data-answer` keys across activities.

All site links and assets are relative or hash-based, so repository-name subpaths on GitHub Pages work without configuration. Google Fonts is an optional external request; system sans-serif fonts provide an offline fallback. No analytics, backend, or external AI calls are used.

## Branding

The supplied Dynamics 365 finance and operations glass logo is used in the header and as the basis for the browser and Apple touch icons in `site/assets`. The original artwork is unchanged; web variants are resized with transparent padding to preserve its proportions. The light theme uses its purple, lavender, and indigo palette, with shared color tokens in `site/styles.css`. Amber is reserved for warnings and suggested alternative first moves. Reading and form text uses 16–17px at the default browser font size, with 14px supporting text and 12px compact labels. These sizes use rem units and stay readable on mobile.

## GitHub Pages

- Repository: https://github.com/tinavanheerden/cowork-workshop
- Website: https://tinavanheerden.github.io/cowork-workshop/
- Source code lives on `main`. GitHub Pages serves the root of `gh-pages`, which contains only the `site` directory's contents.
- Pages uses **Deploy from a branch**, not a custom Actions workflow. This works with the existing GitHub authorization without requesting additional workflow permissions.

To publish changes after committing them to `main`, run these PowerShell commands:

```powershell
node --test
# Continue only if the tests pass.
git push origin main
$siteCommit = git subtree split --prefix site HEAD
# Continue only if the split succeeds.
git push origin "${siteCommit}:refs/heads/gh-pages"
```

In **Settings > Pages**, the publishing source must be **Deploy from a branch**, branch **gh-pages**, folder **/ (root)**. GitHub rebuilds the published site when that branch changes. Review workshop content for public suitability before publishing.

## Verification

```sh
node --test
```

Focused tests cover the suitability decision and its stop-at-first-no behavior. Browser verification should also exercise the tiles, chapter navigation, answer persistence, download, reset, and mobile layouts.
