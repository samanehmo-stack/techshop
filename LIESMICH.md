# TechShop (Version 4) – Anleitung

Der Shop besteht nur aus statischen Dateien (keine Datenbank, kein Server). Die Daten für deine Auswertung gibt er am Ende als Parameter an Qualtrics weiter.

## Ordner
* `index.html`, `style.css`, `app.js` – der Shop
* `config.js` – **hier trägst du den Qualtrics-Link ein**
* `products.js` – Produkte, Preise, Bewertungen
* `img/` – Produktbilder (je Produkt 5 Ansichten)

## 1. Lokal ausprobieren
Doppelklick auf `index.html` startet den Testmodus (gelbes Banner, zufällige Gruppe). Gezielt testen:

    index.html?pid=TEST1&group=A     Gruppe A: Versicherung nicht vorausgewählt
    index.html?pid=TEST2&group=B     Gruppe B: Versicherung vorausgewählt

Auf der Bestätigungsseite siehst du im Testmodus, welche Daten an Qualtrics gehen würden.

## 2. Online stellen
Den ganzen Ordner bei einem Anbieter für statische Webseiten hochladen (GitHub Pages, Netlify, Cloudflare Pages). Danach beide Testlinks mit der echten Adresse ausprobieren.

## 3. Qualtrics: zwei Umfragen
**Umfrage 1 „Einstieg“:** Einwilligung → im Survey Flow ein **Randomizer** („1 Element“, **Evenly Present Elements**) mit zwei Embedded-Data-Elementen `group = A` und `group = B` → Ende der Umfrage: „Redirect to a URL“:

    https://DEINE-SHOP-ADRESSE/index.html?pid=${e://Field/ResponseID}&group=${e://Field/group}

**Umfrage 2 „Fragebogen“:** Ganz oben im Survey Flow ein Embedded-Data-Block mit den Feldnamen (ohne Wert):
`pid, group, ins, insInit, insToggles, nBlocked, items, total, tShop, tCart, nViewed, viewed`.
Danach Manipulationscheck, Vertrauen (H1), wahrgenommene Manipulation (H2), Kontrollvariablen, Demografie. Den anonymen Link dieser Umfrage trägst du in `config.js` bei `returnUrl` ein. Beide Umfragen verknüpfst du über `pid`.

## 4. Was der Shop übergibt
| Feld | Bedeutung |
| --- | --- |
| pid | ResponseID aus Umfrage 1 |
| group | A oder B |
| ins | 1 = Versicherung bei Bestellung im Warenkorb, 0 = nicht |
| insInit | 1 = war vorausgewählt (Gruppe B) |
| insToggles | wie oft das Häkchen geändert wurde |
| nBlocked | wie oft das Pop-up kam (anderes Gerät oder zweiter Kopfhörer) |
| items | gekauftes Produkt, z. B. `k3x1` (Standard: k1 Schwarz, k2 Weiß, k3 Nachtblau, k4 Salbeigrün, k5 Flieder; Premium: p1 Creme, p2 Schwarz) |
| total | Gesamtbetrag in Euro |
| tShop | Sekunden im Shop (ab „Zum Shop“ bis Bestellung) |
| tCart | Sekunden auf der Warenkorb-Seite |
| nViewed, viewed | Anzahl und IDs angesehener Produkte |

## 5. Umsetzung der Vorgaben deiner Betreuerin
* **Keine Marken.** Zwei Modelle: **Standard** (5 Farben, 79,99 €, 30 h Akku) und **Premium** (2 Farben, 89,99 €, 80 h Akku, Geräuschunterdrückung, anderes Design). Innerhalb eines Modells unterscheiden sich die Produkte nur in der Farbe. Die Reihenfolge ist für alle gleich.
* **Vignette** vor dem Shop: Aufgabe „einen Over-Ear-Kopfhörer kaufen“. Andere Geräte oder ein zweiter Kopfhörer lassen sich **nicht** in den Warenkorb legen, stattdessen erscheint ein Pop-up.
* **Keine Bewertungstexte.** Es gibt nur die Sterne mit Anzahl. Wenn du auch die ausblenden willst, setze in `config.js` `showRatings: false`.
* **Keine Zusatzreize**: keine Rabatt-Badges, kein „nur noch X verfügbar“, keine Bestseller-Siegel.
* **Tracking** von Verweildauer und angesehenen Produkten als Kontrollvariablen.
* Die Versicherung steht in der Zusammenfassung direkt über dem Gesamtbetrag. Gruppe A: nicht gewählt, Gruppe B: vorausgewählt. Text und Preis sind in beiden Gruppen identisch.

## 6. Bilder und Quellen
Alle Produktbilder sind KI-generiert und von dir bereitgestellt. Bearbeitet wurde: Logo auf der Ohrmuschel entfernt, Beschriftungsfelder auf den Lautsprecher- und Zubehörbildern entfernt, Farbvarianten Weiß, Nachtblau, Salbeigrün, Flieder (Standard) und Schwarz (Premium) per Umfärben erzeugt. Notiere das im Anhang deiner Arbeit.

## 7. Vor dem Start testen
Pretest mit 2–3 Personen auf Handy und Laptop. Prüfe in Qualtrics, dass `group`, `ins` und `pid` in den Daten ankommen.
