---
title: Datenschutz
---

Diese Seite setzt keine Cookies, zählt keine Besucher und bindet nichts von anderen
Anbietern ein: keine Schriften, keine Videos, keine Werbung. Ganz ohne Daten geht es
trotzdem nicht. Hier steht, welche anfallen, wo sie liegen und wann sie verschwinden.

## Verantwortlicher

Philipp Rosch. Anschrift und Kontakt stehen im [Impressum](/impressum/).

## Der Weg einer Anfrage

Rufst du einen Artikel auf, passiert Folgendes:

1. **Cloudflare** nimmt die Verbindung an. Die Adresse `cisotop.de` zeigt auf deren
   Server, nicht auf meinen.
2. Von dort läuft die Anfrage durch einen verschlüsselten Tunnel zu **meinem Server**.
   Er steht bei Hetzner.
3. Auf meinem Server nimmt der Proxy **Envoy** sie entgegen, protokolliert sie und
   reicht sie an den Webserver **nginx** weiter.
4. nginx liefert eine fertige Datei aus. Dahinter gibt es keine Datenbank und kein
   Programm, das etwas über dich speichern könnte.

## Was mein Server protokolliert

Envoy schreibt für jede Anfrage eine Zeile. Gekürzt auf das, was etwas über dich
verrät, sieht sie so aus:

```json
{
  "start_time": "2026-12-29T19:03:09.149Z",
  "x-forwarded-for": "203.0.113.7",
  "user-agent": "Mozilla/5.0 (X11; Linux x86_64; rv:140.0) Firefox/140.0",
  "method": "GET",
  ":authority": "cisotop.de",
  "x-envoy-origin-path": "/2026/willkommen/",
  "response_code": 200,
  "bytes_sent": 1705,
  "duration": 28,
  "x-request-id": "3f0c…"
}
```

Das sind Zeitpunkt, IP-Adresse, Browser und Betriebssystem, die aufgerufene Seite,
der Status, die Datenmenge und die Dauer. Von welcher Seite du kommst, steht nicht
darin. nginx führt ein eigenes Protokoll, aber ohne IP-Adresse und Browser.

**Wo das liegt:** in einer Protokolldatenbank auf demselben Server.

**Wie lange:** 30 Tage, dann löscht die Datenbank die Einträge selbst. Die Protokolle
sind nicht Teil der Backups.

**Wofür:** um Angriffe zu erkennen und Fehler zu finden. Ich werte nicht aus, wer was
liest, und führe die Einträge nicht mit anderen Daten zusammen.

**Rechtsgrundlage:** Art. 6 Abs. 1 lit. f DSGVO. Mein berechtigtes Interesse ist der
sichere und störungsfreie Betrieb.

## Was Cloudflare sieht

Cloudflare beendet die verschlüsselte Verbindung deines Browsers, prüft die Anfrage und
verschlüsselt sie zum Weiterleiten neu. Dort liegt also alles kurz im Klartext vor: deine
IP-Adresse, der Browser und die aufgerufene Seite. Bei einem Blog, der nur öffentliche
Texte ausliefert und keine Eingaben kennt, halte ich das für vertretbar. Dafür fängt
Cloudflare Überlastungsangriffe ab, und die Adresse meines Servers bleibt verborgen.

Außerdem bittet Cloudflare deinen Browser, Verbindungsfehler an
`a.nel.cloudflare.com` zu melden. Das tun nur manche Browser, und nur wenn ein Aufruf
scheitert.

Cloudflare, Inc. sitzt in den USA und arbeitet für mich als Auftragsverarbeiter.
Daten können dorthin gelangen. Grundlage dafür ist der Angemessenheitsbeschluss der
EU-Kommission zum EU-US Data Privacy Framework. Wie lange Cloudflare Daten behält,
bestimme ich nicht. Es steht in deren
[Datenschutzerklärung](https://www.cloudflare.com/de-de/privacypolicy/).
Rechtsgrundlage ist auch hier Art. 6 Abs. 1 lit. f DSGVO.

## Was Hetzner sieht

Die Hetzner Online GmbH aus Gunzenhausen vermietet mir den Server und betreibt das
Netz. Den Server verwalte ich selbst. Hetzner ist ebenfalls Auftragsverarbeiter, der
Vertrag dazu (Art. 28 DSGVO) besteht. Er lässt eine Verarbeitung nur in der EU und im
Europäischen Wirtschaftsraum zu.

## Was in deinem Browser bleibt

Wählst du ein helles oder dunkles Farbschema, legt die Seite in deinem Browser den
Eintrag `theme` mit dem Wert `light` oder `dark` ab. Er wird nicht übertragen.
Wählst du wieder „System“, wird er gelöscht. Eine Einwilligung braucht das nicht (§ 25
Abs. 2 Nr. 2 TDDDG), denn ohne den Eintrag gäbe es die Funktion nicht, die du gerade
benutzt.

## Wenn du mir schreibst

Meinen Mailserver betreibe ich auf demselben Server selbst. Es liest also kein
Mailanbieter auf meiner Seite mit, bei deinem eigenen Anbieter kann das anders sein.

- **Beim Empfang** protokolliert der Mailserver unter anderem Zeitpunkt, Absender,
  Empfänger und die IP-Adresse des einliefernden Servers, ebenfalls für 30 Tage.
- **Der Spamfilter** läuft auf meinem Server. Er fragt öffentliche Sperrlisten, ob sie
  den einliefernden Server oder verlinkte Domains kennen, und vergleicht Prüfsummen der
  Nachricht mit einer Liste bekannter Spam-Mails bei rspamd.com. Den Text selbst gibt
  er nicht weiter.
- **Keine KI:** Ein Programm auf meinem Server durchsucht mein Postfach nach Rechnungen
  und Fristen. Dafür nutzt es einen KI-Dienst, die OpenRouter, Inc. in den USA. Mails an
  die Adressen aus dem [Impressum](/impressum/) und der
  [security.txt](/.well-known/security.txt) überspringt es, bevor etwas dorthin geht.
  Das klappt, wenn die Adresse im Feld „An“ oder „Kopie“ steht. Bei einer Blindkopie
  erkennt das Programm sie nicht zuverlässig. Auf meinem Server bleibt eine Kopie des
  Vorgangs samt Mail 14 Tage gespeichert.
- **Die Nachricht** liegt in meinem Postfach, bis ich sie lösche. Das tue ich, wenn
  die Sache erledigt ist und kein Gesetz die Aufbewahrung verlangt.
- **Backups** des Postfachs liegen bei der intercolo GmbH in Frankfurt am Main. Eine
  gelöschte Nachricht kann dort noch bis zu einem Jahr enthalten sein. Auch mit
  intercolo besteht ein Vertrag zur Auftragsverarbeitung. Danach bleiben die Daten in
  Deutschland und werden nicht inhaltlich ausgewertet. Die Technik steht im
  Rechenzentrum der aixit GmbH, die laut Vertrag keinen Zugriff auf die Inhalte hat.

Vertrauliches kannst du verschlüsseln, der Schlüssel steht in der
[security.txt](/.well-known/security.txt). Der Betreff bleibt je nach Mailprogramm
lesbar. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f
DSGVO, mein berechtigtes Interesse ist, dir antworten zu können.

## Wenn du mich anrufst

Unter der Nummer im [Impressum](/impressum/) erreichst du einen Anrufbeantworter. Er
läuft auf einer Fritzbox bei mir zu Hause, nicht bei einem Dienst im Internet.

- **Gespeichert werden** deine Rufnummer, falls du sie mitsendest, der Zeitpunkt und
  deine Nachricht.
- **Wie lange:** Die Nachricht lösche ich, wenn die Sache erledigt ist. Der Eintrag in
  der Anrufliste bleibt, bis neuere Anrufe ihn verdrängen.
- **Außerdem beteiligt** ist mein Telefonanbieter, der den Anruf durchleitet.

Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO, mein berechtigtes Interesse ist, dich
zurückrufen zu können.

## Links zu anderen Seiten

Erst wenn du einen Link anklickst, verbindet sich dein Browser mit der fremden Seite.
Woher du kommst, erfährt sie nicht: Der Blog weist deinen Browser an, das zu
verschweigen.

## Deine Rechte

Du kannst Auskunft verlangen (Art. 15 DSGVO), falsche Daten berichtigen lassen (Art. 16),
die Löschung (Art. 17) oder eine Einschränkung der Verarbeitung verlangen (Art. 18). Eine
formlose Mail genügt.

Bei den Protokollen gibt es eine praktische Grenze: Ich weiß nicht, zu wem eine
IP-Adresse gehört. Für eine Auskunft brauche ich deshalb die Adresse und den ungefähren
Zeitpunkt.

**Du kannst der Verarbeitung auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO jederzeit
widersprechen, wenn sich dafür Gründe aus deiner besonderen Situation ergeben (Art. 21
DSGVO).**

Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren (Art. 77). Für
mich zuständig ist die
[Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen](https://www.ldi.nrw.de/).

Du bist nicht verpflichtet, mir Daten zu geben. Ohne IP-Adresse kann der Server dir
allerdings nicht antworten. Automatisierte Entscheidungen oder Profile gibt es nicht.

Stand: Dezember 2026
