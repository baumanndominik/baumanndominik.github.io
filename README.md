# baumanndominik.github.io

Personal homepage of Dominik Baumann, built with Jekyll on GitHub Pages.

## Updating content

Almost everything that changes lives in `_data/`. Edit the file, commit, and GitHub Pages rebuilds the site within a minute or two.

| What | File | Notes |
| --- | --- | --- |
| News | `_data/news.yml` | Newest first. The home page shows the first four; `/news/` shows all. |
| Group members | `_data/members.yml` | `type`: `postdoc` or `phd`; `status`: `active` or `alumni`. Counts on the home page update automatically. |
| Publications | `_data/publications.yml` | `type`: `journal`, `conference`, `report` or `thesis`. Grouped by year automatically. |
| Talks | `_data/talks.yml` | Newest first. `type`: `talk` or `poster`. |
| Research areas | `_data/research.yml` | Also industry collaborations and funding. Up to three papers per area. |
| Teaching | `_data/teaching.yml` | Current courses and past lectures. |
| Service | `_data/service.yml` | Grouped sections. |
| Awards, career, profile links | `_data/awards.yml`, `_data/career.yml`, `_data/profiles.yml` | |

Page layouts are the `*.html` files in the root; shared header and footer are in `_layouts/default.html`; styles in `assets/css/site.css`; research diagrams in `_includes/diagrams/`.

## Privacy

The site sets no cookies, stores nothing in the browser, and loads nothing from third parties: fonts (Inter, Space Grotesk, JetBrains Mono, SIL Open Font License, see `assets/fonts/`) and the only script (`assets/js/publications.js`, the publication filter) are served from this repository. Light and dark mode follow the visitor's system setting through CSS. Keep it that way when adding content: link to videos and external pages instead of embedding them.

## Local preview

```
bundle install
bundle exec jekyll serve
```
