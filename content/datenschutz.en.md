---
title: Privacy
slug: privacy
---

This is a translation. The [German version](/datenschutz/) is authoritative.

This site sets no cookies, does not count visitors and embeds nothing from other
providers: no fonts, no videos, no ads. It still cannot work without any data at all.
This page says which data is created, where it is stored and when it disappears.

## Controller

Philipp Rosch. Address and contact details are in the [legal notice](/en/legal-notice/).

## The path of a request

When you open an article, this happens:

1. **Cloudflare** accepts the connection. The address `cisotop.de` points to their
   servers, not to mine.
2. From there the request travels through an encrypted tunnel to **my server**, which
   is located at Hetzner.
3. On my server, the proxy **Envoy** receives it, logs it and passes it on to the web
   server **nginx**.
4. nginx delivers a finished file. There is no database behind it, and no program that
   could store anything about you.

## What my server logs

Envoy writes one line per request. Reduced to the fields that say something about you,
it looks like this:

```json
{
  "start_time": "2026-12-29T19:03:09.149Z",
  "x-forwarded-for": "203.0.113.7",
  "user-agent": "Mozilla/5.0 (X11; Linux x86_64; rv:140.0) Firefox/140.0",
  "method": "GET",
  ":authority": "cisotop.de",
  "x-envoy-origin-path": "/en/2026/welcome/",
  "response_code": 200,
  "bytes_sent": 1705,
  "duration": 28,
  "x-request-id": "3f0c…"
}
```

These are the time, IP address, browser and operating system, the page requested, the
status, the amount of data and the duration. The page you came from is not included.
nginx keeps a log of its own, but without IP address and browser.

**Where it is stored:** in a log database on the same server.

**How long:** 30 days, then the database deletes the entries itself. The logs are not
part of the backups.

**What for:** to detect attacks and find faults. I do not analyse who reads what, and I
do not combine the entries with other data.

**Legal basis:** Art. 6(1)(f) GDPR. My legitimate interest is running the site securely
and reliably.

## What Cloudflare sees

Cloudflare ends the encrypted connection from your browser, checks the request and
encrypts it again to pass it on. Everything is therefore briefly readable there: your IP
address, your browser and the page requested. For a blog that only delivers public texts
and accepts no input, I consider that acceptable. In return, Cloudflare absorbs overload
attacks, and the address of my server stays hidden.

Cloudflare also asks your browser to report connection errors to
`a.nel.cloudflare.com`. Only some browsers do so, and only if a request fails.

Cloudflare, Inc. is based in the USA and works for me as a processor. Data may be
transferred there. The basis is the European Commission's adequacy decision on the
EU-US Data Privacy Framework. How long Cloudflare keeps data is not up to me. It is
described in their [privacy policy](https://www.cloudflare.com/privacypolicy/). The
legal basis is again Art. 6(1)(f) GDPR.

## What Hetzner sees

Hetzner Online GmbH in Gunzenhausen, Germany, rents the server to me and runs the
network. I administer the server myself. Hetzner is also a processor, under a data
processing agreement (Art. 28 GDPR). It only permits processing within the EU and the
European Economic Area.

## What stays in your browser

If you choose the light or dark colour scheme, the site stores an entry called `theme`
with the value `light` or `dark` in your browser. It is not transmitted. If you switch
back to "System", it is deleted. This needs no consent (Section 25(2) no. 2 TDDDG),
because without the entry the feature you are using would not exist.

## When you write to me

I run my mail server myself, on the same server. So no mail provider reads along on my
side; with your own provider that may be different.

- **On arrival**, the mail server logs, among other things, the time, sender, recipient
  and the IP address of the delivering server, also for 30 days.
- **The spam filter** runs on my server. It asks public blocklists whether they know the
  delivering server or linked domains, and compares checksums of the message with a list
  of known spam at rspamd.com. It does not pass on the text itself.
- **No AI:** A program on my server searches my mailbox for invoices and deadlines. For
  that it uses an AI service, OpenRouter, Inc. in the USA. It skips mail sent to the
  addresses in the [legal notice](/en/legal-notice/) and the
  [security.txt](/.well-known/security.txt) before anything goes there. This works if the
  address is in the "To" or "Cc" field. If it is only in "Bcc", the program does not
  recognise it reliably. A copy of the process, including the mail, is kept on my server
  for 14 days.
- **The message** stays in my mailbox until I delete it. I do that once the matter is
  settled and no law requires me to keep it.
- **Backups** of the mailbox are stored at intercolo GmbH in Frankfurt am Main, Germany.
  A deleted message may remain in them for up to one year. There is a data processing
  agreement with intercolo as well. Under it, the data stays in Germany and its content
  is not analysed. The equipment is housed in the data centre of aixit GmbH, which
  according to the agreement has no access to the content.

You can encrypt confidential content; the key is in the
[security.txt](/.well-known/security.txt). The subject may stay readable depending on
your mail program. The
legal basis is Art. 6(1)(f) GDPR; my legitimate interest is being able to answer you.

## When you call me

The number in the [legal notice](/en/legal-notice/) reaches an answering machine. It runs
on a Fritzbox router at my home, not on a service on the internet.

- **What is stored:** your phone number, if you transmit it, the time and your message.
- **How long:** I delete the message once the matter is settled. The entry in the call
  list stays until newer calls push it out.
- **Also involved** is my telephone provider, which carries the call.

The legal basis is Art. 6(1)(f) GDPR; my legitimate interest is being able to call you
back.

## Links to other sites

Your browser only connects to another site when you click a link. That site does not
learn where you came from: the blog tells your browser not to reveal it.

## Your rights

You can request access (Art. 15 GDPR), have wrong data corrected (Art. 16), and request
erasure (Art. 17) or restriction of processing (Art. 18). An informal email is enough.

For the logs there is a practical limit: I do not know who an IP address belongs to. To
answer a request I therefore need the address and the approximate time.

**You can object to processing based on Art. 6(1)(f) GDPR at any time, on grounds
relating to your particular situation (Art. 21 GDPR).**

You can also lodge a complaint with a data protection authority (Art. 77). The one
responsible for me is the
[State Commissioner for Data Protection and Freedom of Information of North Rhine-Westphalia](https://www.ldi.nrw.de/).

You are not obliged to give me any data. Without an IP address, however, the server
cannot answer you. There are no automated decisions or profiles.

Last updated: December 2026
