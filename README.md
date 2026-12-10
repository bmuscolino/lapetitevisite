# La Petite Visite — website

A [Jekyll](https://jekyllrb.com) site, ready for GitHub Pages. All the words, prices and links live in
small text files; the pages are built from shared templates.

© 2026 La Petite Visite. All rights reserved — see [LICENSE](LICENSE). This is not open source.

## Where things are

| What | Where |
|---|---|
| Site settings: featured house, number of "coming soon" cards, platforms, social links | `_config.yml` |
| One file per visite → page at `/visites/<name>/` and a card on the home page | `_houses/<name>.md` |
| One file per listing agent → page at `/agents/<name>/` | `_agents/<name>.md` |
| Home page / contact page | `index.html`, `contact.html` |
| Page templates (house, agent, shared frame) | `_layouts/` |
| Reusable pieces (cards, price game, platform buttons…) | `_includes/` |
| Styles, scripts | `assets/css/site.css`, `assets/js/` |
| Paintings and headshots | `assets/images/houses/`, `assets/images/agents/` |

## Add a new visite

1. Put the painting in `assets/images/houses/` (e.g. `petit-cottage.jpg`, landscape, about 1100 px wide).
2. Copy `_houses/maison-bleue.md` to `_houses/petit-cottage.md` and edit the values at the top:
   number, title, address, summary, coup de cœur, price, agent, video links, facts, rooms.
   The text under the second `---` is the story shown on the house page.
3. If the listing agent is new, copy `_agents/jill-patel.md`, edit it, and put their headshot in
   `assets/images/agents/`. In the house file, set `agent:` to the agent file name (without `.md`).
4. To put the new house in the "À la une" spot, set `featured_house:` in `_config.yml`.

Lower `coming_soon:` in `_config.yml` as real visites replace the placeholder cards.

## Preview on this Mac

Same setup as the monsieurdom site: Ruby comes from [mise](https://mise.jdx.dev) (see `mise.toml`) and
Jekyll 4.4 from the `Gemfile`. In this folder:

```bash
mise exec -- bundle install
```

```bash
mise exec -- bundle exec jekyll serve --port 4010
```

then open http://localhost:4010.

## Publish on GitHub Pages

The repo is `bmuscolino/lapetitevisite`. Every push to `main` builds the site with Jekyll 4.4 and
publishes it, through the workflow in `.github/workflows/pages.yml`.

One-time setup on GitHub: Settings → Pages → Source: **GitHub Actions**, and Custom domain:
`lapetitevisite.com` (DNS at DreamHost: four A records to GitHub's Pages addresses, and `www` as a
CNAME to `bmuscolino.github.io`). Tick "Enforce HTTPS" once the domain check passes.

Build progress and errors show in the repo's **Actions** tab.
