[![CoderaHub Official Website — Human direction. AI-assisted development.](assets/cover.svg)](https://coderahub.github.io/)

# CoderaHub Official Website

[Website](https://coderahub.github.io/) · [Download source](https://github.com/CoderaHub/coderahub.github.io/archive/refs/heads/main.zip) · [Run locally](#run-locally) · [CoderaHub on GitHub](https://github.com/CoderaHub)

This repository contains the Arabic website for **CoderaHub**. It introduces the initiative and connects readers directly to the source repositories of its Android apps, AI tools and Windows utilities.

## Vision

CoderaHub is a personal, independent, startup-style online initiative dedicated to creating and sharing software projects through AI-assisted development, often referred to as vibe coding, including free and open-source software. It is not a registered company or an established commercial business. It currently has no physical premises, legal corporate presence, or commercial activity.

One person directs the work, from choosing a problem and defining the intended behavior to reviewing the code and testing the result. AI helps explore approaches, draft implementations and refine them. Each project has its own scope, maturity and licensing terms.

## Explore the website

- **[Home](docs/index.html)** introduces the initiative and its development approach.
- **[Projects](docs/projects.html)** groups tools by platform and links to each project’s own documentation, source and license information.
- **Site settings** offer Cloud Blue, Glass Blue and Deep Teal. The preference stays in the visitor’s browser.

## Run locally

[Download the source archive](https://github.com/CoderaHub/coderahub.github.io/archive/refs/heads/main.zip), extract it and open `docs/index.html`. The generated pages, Arabic font, illustrations and scripts are included. No build or package installation is needed to preview them.

For a working copy with Git history, use the following commands instead.

```sh
git clone https://github.com/CoderaHub/coderahub.github.io.git
cd coderahub.github.io
```

For consistent theme storage across pages, serve the extracted or cloned folder over local HTTP with Python 3.

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Open [localhost](http://127.0.0.1:8000/) and stop the server with Ctrl+C.

## Maintain the site

The shared [build script](build.mjs) generates two static HTML documents. Run `node build.mjs` from the repository root after editing the template. The complete deployable site lives in [docs/](docs/). It requires no backend, database, remote font service or runtime API.

- Edit [the catalog](docs/catalog.js) to add owner-approved projects. Verify the repository URL, license and description. Store card illustrations in [docs/cards/](docs/cards/).
- Edit [the stylesheet](docs/site.css) for theme tokens and responsive layouts, and [the browser script](docs/app.js) for settings and category behavior.
- Before committing, check navigation, keyboard focus, theme persistence, category links and narrow screens. Review the generated changes with `git diff`.

## Attribution

Noto Sans Arabic is bundled under the [SIL Open Font License](docs/font-license.txt). Each linked project governs its own code and assets. Its license does not automatically apply to this website.
