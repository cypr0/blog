# cisotop.de

Website and texts of my blog, built with [Hugo](https://gohugo.io). The articles are
published in German and English.

## Setup

```bash
git config core.hooksPath .githooks
```

The hook blocks drafts: the repository is public and its history is permanent. An
article is only committed once it is finished.

## Writing

```bash
hugo new content posts/my-article
hugo server -D -F
```

The first command creates both language versions in the same folder:

| File | Language | Address |
| --- | --- | --- |
| `index.md` | German | `/2026/my-article/` |
| `index.en.md` | English | `/en/2026/<slug>/` |

The DE/EN switch connects the two files automatically. If one version is missing or
still a draft, it leads to the article list in the other language. Fixed interface texts
are in `i18n/`.

Parts of a series carry the same `series` in their front matter. From the second part on,
each one shows a list of all parts.

Each article gets a preview image for shared links with its title on it, drawn during the
build (`layouts/_partials/share-image.html`).

The preview runs at <http://localhost:1313>. Images belong in the folder of the article.
To publish, set `draft: false` in both files and push to `main`.

To publish later, set `date` in both files to the day on which the article should appear.
Until then it is missing from the website, but anybody can already read it in this
repository.

## Publishing

A push to `main` builds the pages and stores them as a signed image,
`ghcr.io/cypr0/blog:main`. The build stops as long as `PLACEHOLDER` appears anywhere in
the pages. Several times a day, a run checks whether a scheduled article has become due
and builds a new image only in that case. `gh workflow run publish.yaml` starts the check
by hand. How the web server is run is described in
[k8s-ops](https://github.com/cypr0/k8s-ops/blob/main/docs/apps/blog.md).

## Releases

On the first of each month, a workflow creates a release named `year.month.number` if
anything has changed. It lists the changes and the matching image. To create one at any
other time, run `gh workflow run release.yaml`. Publishing does not depend on it: every
push to `main` goes into a new image right away.

## Legal notice

Postal address, email address and phone number are not in this repository but in the
GitHub secrets `IMPRINT_STREET`, `IMPRINT_CITY`, `IMPRINT_EMAIL` and `IMPRINT_PHONE`.
The build inserts them. If one is missing, `PLACEHOLDER` appears and the build stops.
Hidden characters in the HTML keep simple scrapers away, and search engines are asked
not to index the page.

## Once a year

Extend `Expires` in `security.txt` and sign the file again. The signature covers the
exact content, so never edit only the finished file under `static/`.

## Licence

- **Texts and graphics** in `content/`: [CC BY 4.0](LICENSE-CONTENT.txt), unless stated
  otherwise. Please credit "Philipp Rosch, cisotop.de" and add a link.
- **Code**, including code examples in articles: [MIT](LICENSE).
- **Not included** are the name "cisotop", the logo and photos of people.
- Third-party components: [THIRD-PARTY.md](THIRD-PARTY.md)
