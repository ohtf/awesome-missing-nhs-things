# `s/`

The `s/` directory contains some simple convenience scripts to speed up and standardise working with this repository. Each script's header comment has the details.

## `s/docs`

Serve the docs site locally with live reload, on the first free port in 8000-8030, and open the browser. One-off setup: `python3 -m venv .venv && ./.venv/bin/pip install -r requirements.txt`.

- `s/docs` - serve and open the browser
- `s/docs --no-open` - serve without opening the browser

## `s/preview-github`

Preview the Markdown roughly as GitHub renders it, with live reload. Needs Python 3 and a network connection.

- `s/preview-github` - serve on a free port and open the browser
- `PORT=8080 s/preview-github --no-open` - fixed port, no browser

## `s/build`

Build the site into `site/`, exactly as CI does.

- `s/build --strict` - fail on any warning, as CI does

## `s/lint`

Lint every Markdown file with markdownlint-cli2 (needs Node.js).

- `s/lint`

## `s/check-docs-nav`

Fail on pages missing from the `nav` in `mkdocs.yml`, or `nav` entries with no page.

- `s/check-docs-nav`

## `s/list-summary`

Regenerate the section list and status counts on the home page and in the README from the `nav` and the list pages.

- `s/list-summary` - update `docs/index.md` and `README.md`
- `s/list-summary --check` - fail if they are out of date, as CI does

## `s/check-links`

Check internal and external links with lychee (needs `lychee` on `PATH`).

- `s/check-links`

## `s/brand-images`

Render the 1200x630 social preview `docs/assets/social-card.png` from `design/social-card.html` with headless Chromium. Upload the result by hand as the GitHub repository's social preview after changing it.

- `s/brand-images`
