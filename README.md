# cisotop.de

Website und Texte meines Blogs, gebaut mit [Hugo](https://gohugo.io).

## Einrichten

```bash
git config core.hooksPath .githooks
```

Der Hook lässt keine Entwürfe durch: Das Repo ist öffentlich, und die Historie
vergisst nichts. Ein Artikel wird erst committet, wenn er fertig ist.

## Schreiben

```bash
hugo new content posts/mein-artikel
hugo server -D
```

Der erste Befehl legt beide Sprachfassungen im selben Ordner an:

| Datei | Sprache | Adresse |
| --- | --- | --- |
| `index.md` | Deutsch | `/2026/mein-artikel/` |
| `index.en.md` | Englisch | `/en/2026/<slug>/` |

Der Umschalter DE/EN verbindet die beiden Dateien von selbst. Fehlt eine
Fassung oder ist sie noch Entwurf, führt er zur Artikelliste der anderen
Sprache. Feste Texte der Oberfläche stehen in `i18n/`.

Die Vorschau läuft auf <http://localhost:1313>. Bilder gehören in den Ordner
des Artikels. Zum Veröffentlichen in beiden Dateien `draft: false` setzen und
auf `main` pushen.

## Veröffentlichung

Ein Push auf `main` baut die Seiten und legt sie als signiertes Image
`ghcr.io/cypr0/blog:main` ab. Solange irgendwo noch `PLATZHALTER` steht, bricht
der Build ab. Wie der Webserver betrieben wird, steht in
[k8s-ops](https://github.com/cypr0/k8s-ops/blob/main/docs/apps/blog.md).

## Jährlich

`Expires` in der `security.txt` verlängern und die Datei neu signieren. Die Signatur
gilt für den genauen Inhalt, also nie nur die fertige Datei unter `static/` ändern.

## Lizenz

- **Texte und Grafiken** in `content/`: [CC BY 4.0](LICENSE-CONTENT.txt), sofern
  nicht anders angegeben. Bitte „Philipp Rosch, cisotop.de“ nennen und verlinken.
- **Code**, auch Codebeispiele in Artikeln: [MIT](LICENSE).
- **Ausgenommen** sind der Name „cisotop“, das Logo und Fotos von Personen.
- Fremde Bestandteile: [THIRD-PARTY.md](THIRD-PARTY.md)
