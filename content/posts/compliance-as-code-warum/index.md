---
title: "Compliance as Code, Teil 1: Warum überhaupt?"
date: 2027-01-04T06:00:00+01:00
description: "Risikoregister und Audits zeigen, wie es an einem Tag aussah. Warum ich Anforderungen, Prüfungen und Nachweise lieber wie Code behandle, und wo das an Grenzen stößt."
tags: ["Compliance as Code", "ISMS"]
series: Compliance as Code
draft: false
---

Kurz vor dem Audit beginnt die Suche. Wer hat den aktuellen Screenshot der
Passwortrichtlinie? Stimmt die Liste der Administratoren noch? Warum steht im
Risikoregister eine Maßnahme als offen, die seit dem Frühjahr läuft? Am Ende passt alles
zusammen, und zwei Wochen später stimmt die Hälfte schon wieder nicht mehr.

An den Menschen liegt das nicht. Das Verfahren stammt aus einer Zeit, in der sich Systeme
langsamer verändert haben als die Dokumente darüber. Heute ist es umgekehrt.

## Das Dokument kennt das System nicht

In vielen Organisationen gibt es zwei Welten. In der einen beschreiben Richtlinien,
Tabellen und Risikoregister, wie es sein soll. In der anderen laufen Server, Cloud-Konten
und Anwendungen, die sich jeden Tag ändern. Verbunden sind beide durch Menschen, die
nachfragen, abtippen und Screenshots machen.

Das hat drei Folgen:

- **Der Nachweis veraltet sofort.** Ein Audit zeigt eine Stichprobe an einem Stichtag. Was
  am Tag danach passiert, sieht es nicht.
- **Dieselbe Arbeit fällt mehrfach an.** ISO 27001, NIS2 und Kundenfragebögen fragen oft
  nach demselben. Beantwortet wird es jedes Mal neu, in Konzernen auch noch in jedem Land.
- **Abweichungen fallen zufällig auf.** Niemand merkt, dass eine Einstellung
  zurückgesetzt wurde, bis jemand danach fragt. Oder bis sie ein Angreifer findet.

## Was die Technik schon gelernt hat

Der IT-Betrieb kannte das Problem auch. Server wurden von Hand eingerichtet, die
Dokumentation hinkte hinterher, und keiner glich dem anderen. Die Antwort war
Infrastructure as Code: Der gewünschte Zustand steht in Textdateien, liegt in einer
Versionsverwaltung und wird automatisch hergestellt. Wer etwas ändern will, schlägt die
Änderung vor, jemand prüft sie, und die Historie zeigt für immer, wer was wann warum
geändert hat.

Jeder Auditor müsste davon träumen. Compliance as Code überträgt das Prinzip auf die
Anforderungen. Vier Dinge werden maschinenlesbar und hängen zusammen:

1. die **Anforderung**: Was verlangen Gesetz, Norm oder eigene Richtlinie?
2. die **Umsetzung**: Womit erfüllen wir sie, und wer ist zuständig?
3. die **Prüfung**: Woran erkennt eine Maschine, dass es stimmt?
4. der **Nachweis**: Was kam bei der letzten Prüfung heraus, und wann war das?

## Ein Beispiel

Administratoren sollen sich nur mit einem zweiten Faktor anmelden. In der Tabelle steht
dazu „umgesetzt“, vielleicht mit einem Datum. Als Code sieht es stark vereinfacht so aus:

```yaml
anforderung: Administratoren melden sich mit einem zweiten Faktor an
quellen:
  - ISO/IEC 27001:2022, A.8.5
  - NIS2-Richtlinie, Art. 21 Abs. 2 Buchst. j
umsetzung: Richtlinie "admin-mfa" im zentralen Anmeldedienst
zustaendig: Team Identität
pruefung:
  frage: Gibt es ein Administratorkonto ohne zweiten Faktor?
  erwartet: 0
  intervall: täglich
```

Das Format habe ich mir für diesen Artikel ausgedacht, um die richtigen geht es in Teil 2.
Entscheidend ist, was sich ändert. Die Prüfung läuft jeden Tag und nicht einmal im Jahr.
Ihr Ergebnis zählt für beide Regelwerke. Und legt jemand ein Konto ohne zweiten Faktor an,
steht das am nächsten Morgen im Lagebild und nicht erst im nächsten Auditbericht.

## Was ich mir davon verspreche

- **Ein aktuelles Lagebild.** Die Frage „Wie stehen wir da?“ lässt sich mit Daten von
  heute beantworten.
- **Einmal prüfen, mehrfach nachweisen.** Kommt ein neues Regelwerk dazu, beginnt die
  Arbeit mit der Zuordnung und nicht wieder bei null.
- **Nachvollziehbare Entscheidungen.** Auch eine Ausnahme ist eine Änderung mit
  Begründung, Freigabe und Ablaufdatum.
- **Eine gemeinsame Sprache.** Technik und GRC arbeiten an denselben Dateien und reden
  nicht mehr über verschiedene Versionen der Wirklichkeit.
- **Zeit für das Wesentliche.** Wer keine Screenshots mehr sammelt, kann sich um Risiken
  und um Menschen kümmern.

## Wo es an Grenzen stößt

Eine Maschine erkennt, ob ein zweiter Faktor eingeschaltet ist. Ob die Geschäftsführung
hinter der Sicherheitsstrategie steht oder ob sich jemand traut, einen Fehler zu melden,
erkennt sie nicht. Solche Fragen brauchen weiter Gespräche.

Auch grüne Haken können lügen. Eine Prüfung, die still ausfällt oder das Falsche misst, ist
gefährlicher als gar keine, weil sich alle auf sie verlassen. Prüfungen müssen also selbst
geprüft werden.

Und es kostet erst einmal Arbeit. Anforderungen so zu formulieren, dass eine Maschine sie
versteht, zwingt zu Entscheidungen, die ein weicher Satz in einer Richtlinie bisher
verdeckt hat. Das ist mühsam, aber oft schon der halbe Gewinn.

## Warum gerade jetzt

Das Bundesamt für Sicherheit in der Informationstechnik veröffentlicht seinen neuen
Grundschutz++ von vornherein maschinenlesbar. Der
[Anwenderkatalog](https://github.com/BSI-Bund/Stand-der-Technik-Bibliothek) enthielt am
18. Dezember 2026 genau 1014 Anforderungen, und zwar als Datei, mit der Programme arbeiten
können. Damit wird aus einem Thema für Bastler eines für alle, die in Deutschland mit
IT-Grundschutz zu tun haben.

Das Format dahinter heißt OSCAL. Was es kann, welche Alternativen es gibt und warum es
gerade etwas unruhig darum geworden ist, steht in Teil 2.
